import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Private Enquiry — Dalmia Family Office Trust" },
      { name: "description", content: "Reach the Dalmia Family Office Trust in New Delhi. Conversations begin in confidence." },
      { property: "og:title", content: "Private Enquiry — Dalmia Family Office Trust" },
      { property: "og:description", content: "Narain Manzil, 23 Barakhamba Road, New Delhi." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="mx-auto max-w-[1480px] px-6 pb-24 pt-44 md:px-12 md:pt-56">
        <Reveal><p className="eyebrow">Private Enquiry</p></Reveal>
        <Reveal delay={100}>
          <h1 className="display mt-8 max-w-5xl text-6xl md:text-[8rem]">
            In <em className="italic font-light text-[var(--gold)]">confidence,</em><br />always.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1480px] px-6 pb-32 md:px-12">
        <div className="grid gap-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal><p className="eyebrow">Office</p></Reveal>
            <Reveal delay={100}>
              <p className="mt-6 font-serif text-2xl leading-snug md:text-3xl">
                Narain Manzil<br />
                23 Barakhamba Road<br />
                New Delhi, India
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-12 space-y-8">
                <div>
                  <p className="eyebrow">Hours</p>
                  <p className="mt-3 font-serif text-lg">By appointment, Monday to Friday</p>
                </div>
                <div>
                  <p className="eyebrow">Mandate</p>
                  <p className="mt-3 font-serif text-lg">Single Family Office — Established 2017</p>
                </div>
                <div>
                  <p className="eyebrow">Discretion</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    The Trust does not solicit unsolicited proposals. Introductions are made through
                    trusted intermediaries and existing partners of the family.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-10"
              >
                <Field label="Your Name" name="name" type="text" />
                <Field label="Affiliation" name="affiliation" type="text" />
                <Field label="Email" name="email" type="email" />
                <div>
                  <label className="eyebrow block">Subject of Enquiry</label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="mt-4 w-full resize-none border-b border-border bg-transparent py-3 font-serif text-xl text-foreground placeholder-muted-foreground/50 outline-none transition-colors focus:border-[var(--gold)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sent}
                  className="group flex items-center gap-4 border border-foreground bg-foreground px-10 py-5 text-[0.7rem] uppercase tracking-[0.32em] text-background transition-all hover:bg-transparent hover:text-foreground disabled:bg-[var(--gold)] disabled:border-[var(--gold)] disabled:text-[var(--ivory)]"
                >
                  {sent ? "Received — thank you" : "Submit in confidence"}
                  {!sent && <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type }: { label: string; name: string; type: string }) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow block">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="mt-4 w-full border-b border-border bg-transparent py-3 font-serif text-xl text-foreground outline-none transition-colors focus:border-[var(--gold)]"
      />
    </div>
  );
}
