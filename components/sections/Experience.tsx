import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { experience } from "@/data/experience";
import { todoStyle } from "@/lib/format";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-ink/10 bg-paper-dark/40 py-24">
      <Container>
        <Reveal>
          <SectionHeading note="the working bit" title="Where I've worked" />
        </Reveal>

        <div className="mt-14 divide-y divide-ink/15 border-y border-ink/15">
          {experience.map((job, i) => (
            <Reveal key={job.company + i}>
              <article className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:gap-12">
                <header>
                  <p className={`font-hand text-xl text-terracotta ${todoStyle(job.duration)}`}>
                    {job.duration}
                  </p>
                  <h3 className={`mt-1 font-serif text-3xl leading-tight font-semibold ${todoStyle(job.company)}`}>
                    {job.company}
                  </h3>
                  <p className={`mt-1 text-ink-soft ${todoStyle(job.role)}`}>{job.role}</p>
                </header>

                <div>
                  <p className={`font-serif text-xl leading-relaxed ${todoStyle(job.overview)}`}>
                    {job.overview}
                  </p>

                  <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-soft marker:text-terracotta">
                    {job.responsibilities.map((r) => (
                      <li key={r} className={todoStyle(r)}>{r}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>

                  <div className="mt-8 border-l-2 border-terracotta pl-5">
                    <p className="font-hand text-2xl text-terracotta">what I learned</p>
                    <p className={`mt-1 font-serif text-lg ${todoStyle(job.learned)}`}>
                      {job.learned}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}