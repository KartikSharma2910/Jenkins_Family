/**
 * Static site exporter for Hostinger / any plain HTML host.
 *
 * Pipeline:
 *   1. `vite build` (produces dist/client + dist/server worker)
 *   2. spin up the built worker via `wrangler dev` on a local port
 *   3. fetch every route in ROUTES, save as <route>/index.html
 *   4. copy dist/client/** assets and .htaccess into dist-static/
 *
 * Output: dist-static/  → upload the CONTENTS to Hostinger public_html/
 */
import { spawn } from "node:child_process";
import { cp, mkdir, writeFile, rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROUTES = ["/", "/about", "/philosophy", "/portfolio", "/contact"];
const PORT = 8799;
const OUT = "dist-static";

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: "inherit", shell: false, ...opts });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exit ${code}`))));
  });
}

async function waitFor(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok || r.status === 404) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server never became ready at ${url}`);
}

async function main() {
  console.log("→ vite build");
  await run("bunx", ["vite", "build"]);

  console.log(`→ wrangler dev on :${PORT}`);
  const wrangler = spawn(
    "bunx",
    ["wrangler", "dev", "--port", String(PORT), "--local", "--log-level", "warn"],
    { stdio: ["ignore", "inherit", "inherit"] },
  );

  try {
    await waitFor(`http://127.0.0.1:${PORT}/`);

    await rm(OUT, { recursive: true, force: true });
    await mkdir(OUT, { recursive: true });

    if (existsSync("dist/client")) {
      await cp("dist/client", OUT, { recursive: true });
    }

    for (const route of ROUTES) {
      const res = await fetch(`http://127.0.0.1:${PORT}${route}`);
      if (!res.ok) throw new Error(`${route} → HTTP ${res.status}`);
      const html = await res.text();
      const dir = route === "/" ? OUT : path.join(OUT, route);
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, "index.html"), html, "utf8");
      console.log(`   ✓ ${route}`);
    }

    // Ensure .htaccess is present (Apache/Hostinger routing fallback)
    const htaccessSrc = "public/.htaccess";
    if (existsSync(htaccessSrc)) {
      await writeFile(path.join(OUT, ".htaccess"), await readFile(htaccessSrc, "utf8"));
    }

    console.log(`\n✅ Static site written to ${OUT}/`);
    console.log(`   Upload the CONTENTS of ${OUT}/ to Hostinger public_html/`);
  } finally {
    wrangler.kill("SIGTERM");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
