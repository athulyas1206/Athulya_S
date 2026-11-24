import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import { isTodo, todoStyle } from "@/lib/format";

export default function Footer() {
  const c = site.contact;
  const socials = [
    { label: "LinkedIn", href: c.linkedin },
    { label: "GitHub", href: c.github },
    { label: "Email", href: `mailto:${c.email}`, raw: c.email },
  ].filter((s) => !isTodo(s.raw ?? s.href));

  return (
    <footer className="border-t border-ink/10 py-12">
      <Container className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl font-semibold">
            {site.name}
            <span className="text-terracotta">.</span>
          </p>
          <p className={`mt-3 max-w-xs font-hand text-xl text-ink-soft ${todoStyle(site.footer.closing)}`}>
            {site.footer.closing}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink-soft">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-terracotta-deep">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-2 text-sm text-ink-soft">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="hover:text-terracotta-deep"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-10">
        <p className="text-xs text-ink-soft">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}