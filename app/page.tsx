import { site } from "@/data/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  return (
    <main id="main">
      {site.nav.map((item) => {
        const id = item.href.replace("/#", "");
        return (
          <section
            key={id}
            id={id}
            className="flex min-h-[80vh] items-center border-b border-ink/10"
          >
            <Container>
              <Reveal>
                <p className="font-hand text-2xl text-terracotta">
                  section placeholder
                </p>
                <h2 className="font-serif text-5xl">{item.label}</h2>
                <div className="mt-4 flex gap-2">
                  <Tag>Next.js</Tag>
                  <Tag>Tailwind</Tag>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/#contact">Primary</Button>
                  <Button href="/#about" variant="outline">
                    Outline
                  </Button>
                  <Button href="/#home" variant="text">
                    Text link
                  </Button>
                </div>
              </Reveal>
            </Container>
          </section>
        );
      })}
    </main>
  );
}