import { site } from "@/data/site";
import Container from "@/components/ui/Container";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

// Sections we haven't built yet
const upcoming = site.nav.filter(
  (n) => !["/#home", "/#about"].includes(n.href)
);

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />

      {upcoming.map((item) => {
        const id = item.href.replace("/#", "");
        return (
          <section
            key={id}
            id={id}
            className="flex min-h-[60vh] items-center border-t border-ink/10"
          >
            <Container>
              <p className="font-hand text-2xl text-terracotta">coming soon</p>
              <h2 className="font-serif text-4xl">{item.label}</h2>
            </Container>
          </section>
        );
      })}
    </main>
  );
}