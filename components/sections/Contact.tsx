import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { isTodo } from "@/lib/format";

export default function Contact() {
  const c = site.contact;
  const items = [
    { label: "Email", value: c.email, href: `mailto:${c.email}`, icon: Mail },
    { label: "Phone", value: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}`, icon: Phone },
    { label: "LinkedIn", value: c.linkedin, href: c.linkedin, icon: ArrowUpRight },
    { label: "GitHub", value: c.github, href: c.github, icon: ArrowUpRight },
  ];

  return (
    <section id="contact" className="bg-forest py-28 text-paper">
      <Container>
        <Reveal>
          <p className="font-hand text-2xl text-highlight">one last thing</p>
          <h2 className="mt-2 max-w-3xl font-serif text-5xl leading-[1.05] font-semibold sm:text-6xl">
            Have something interesting in mind? Let&apos;s talk.
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {items.map(({ label, value, href, icon: Icon }, i) => {
            const todo = isTodo(value);
            const external = href.startsWith("http");
            const inner = (
              <>
                <span>
                  <span className="block text-xs tracking-widest text-paper/60 uppercase">{label}</span>
                  <span className="mt-1 block font-serif text-xl break-all">{todo ? value : label === "Email" || label === "Phone" ? value : `Find me on ${label}`}</span>
                </span>
                <Icon size={20} aria-hidden className="shrink-0 text-highlight" />
              </>
            );
            return (
              <Reveal key={label} delay={i * 0.06}>
                {todo ? (
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-highlight/50 p-6 text-paper/70">
                    {inner}
                  </div>
                ) : (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center justify-between gap-4 rounded-xl border border-paper/20 p-6 transition-colors hover:border-highlight hover:bg-paper/5 focus-visible:outline-2 focus-visible:outline-highlight"
                  >
                    {inner}
                  </a>
                )}
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}