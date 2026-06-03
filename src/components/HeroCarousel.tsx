import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import alpsImg from "@/assets/alps.jpg";
import lakeImg from "@/assets/lake-zurich.jpg";
import officeImg from "@/assets/office-interior.jpg";

const SLIDES = [
  { src: alpsImg, name: "Säntis Massif", meta: "Canton Appenzell · Reference Asset" },
  { src: lakeImg, name: "Lake Zürich", meta: "Obersee · 47°10′N 8°45′E" },
  { src: officeImg, name: "Altendorf Office", meta: "Brügglistrasse 2 · 8852 SZ" },
];

function CircleArrow() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-brand transition-transform group-hover:translate-x-1">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

export function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative h-[92vh] min-h-[680px] w-full overflow-hidden bg-foreground">
      {SLIDES.map((s, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-out"
          style={{ opacity: i === idx ? 1 : 0 }}
          aria-hidden={i !== idx}
        >
          <img
            src={s.src}
            alt=""
            width={1920}
            height={1280}
            className="h-full w-full object-cover animate-ken-burns"
            loading={idx === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}
      {/* Soft cinematic vignette — keep image legible like Walton */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/70" />
      <div className="absolute inset-0 bg-foreground/10" />

      {/* Centered uppercase headline + CTAs */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="px-6 w-full max-w-5xl text-center text-background">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.01em] uppercase leading-[1.05] text-balance text-shadow-hero animate-fade-up">
            A Private Swiss Family Office<br className="hidden md:block" /> for Patient Capital
          </h1>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 animate-fade-up">
            <Link to="/investments" className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background">
              View Our Mandate
              <CircleArrow />
            </Link>
            <Link to="/about" className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background">
              Read Our Doctrine
              <CircleArrow />
            </Link>
          </div>
        </div>
      </div>

      {/* Location chip (bottom-right) */}
      <div className="absolute bottom-8 right-6 md:right-10 text-background z-10">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="font-display text-lg md:text-xl font-bold tracking-tight">{SLIDES[i].name}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/70">{SLIDES[i].meta}</div>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/15 backdrop-blur border border-background/30">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1.5a3 3 0 0 0-3 3c0 2.5 3 6 3 6s3-3.5 3-6a3 3 0 0 0-3-3Z" stroke="currentColor" strokeWidth="1.2"/>
              <circle cx="6" cy="4.5" r="1" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
          </span>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-px w-8 transition-all ${i === idx ? "bg-background w-12" : "bg-background/40"}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator (bottom-center) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-background/80">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="h-10 w-px bg-background/60 animate-pulse" />
      </div>
    </div>
  );
}
