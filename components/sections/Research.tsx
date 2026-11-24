import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { publications } from "@/data/publications";
import { todoStyle } from "@/lib/format";

export default function Research() {
  return (
    <section id="research" className="border-t border-ink/10 bg-white/50 py-24">
      <Container>
        <Reveal>
          <SectionHeading note="the more serious bit" title="Papers & ideas" />
        </Reveal>

        {publications.length === 0 ? (
          <p className="mt-12 text-ink-soft">Publications will appear here.</p>
        ) : (
          <ol className="mt-12 divide-y divide-ink/15 border-y border-ink/15">
            {publications.map((pub, i) => (
              <Reveal key={pub.title + i}>
                <li className="grid gap-4 py-10 md:grid-cols-[5rem_1fr] md:gap-8">
                  <span aria-hidden className="font-serif text-4xl text-ink/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    {pub.area && (
                      <p className={`text-xs font-medium tracking-widest text-terracotta-deep uppercase ${todoStyle(pub.area)}`}>
                        {pub.area}
                      </p>
                    )}
                    <h3 className={`mt-1 font-serif text-2xl leading-snug font-semibold ${todoStyle(pub.title)}`}>
                      {pub.title}
                    </h3>
                    <p className={`mt-2 text-ink-soft italic ${todoStyle(pub.authors)}`}>{pub.authors}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      <span className={todoStyle(pub.venue)}>{pub.venue}</span> ·{" "}
                      <span className={todoStyle(pub.date)}>{pub.date}</span>
                    </p>
                    {pub.summary && (
                      <p className={`mt-4 max-w-2xl text-ink-soft ${todoStyle(pub.summary)}`}>{pub.summary}</p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      {pub.link && (
                        <a
                          href={pub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-terracotta-deep hover:underline"
                        >
                          Read the paper <ArrowUpRight size={14} />
                        </a>
                      )}
                      {pub.relatedProject && (
                        <Link
                          href={`/projects/${pub.relatedProject}`}
                          className="font-medium text-terracotta-deep hover:underline"
                        >
                          Related project →
                        </Link>
                      )}
                      {pub.award && (
                        <span className="rounded bg-highlight/60 px-2 py-0.5 font-medium">{pub.award}</span>
                      )}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        )}
      </Container>
    </section>
  );
}