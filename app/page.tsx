import { site } from "@/data/site";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <p className="font-hand text-2xl text-terracotta">hey there 👋</p>
      <h1 className="font-serif text-6xl leading-tight">
        I&apos;m {site.name}.
      </h1>
      <p className="mt-6 text-lg text-ink-soft">
        Setup works. This is a{" "}
        <span className="bg-highlight px-1">highlighted word</span>, and this
        is where the real site will grow.
      </p>
      <button className="mt-8 rounded-full bg-terracotta px-6 py-3 text-paper transition hover:bg-terracotta-deep">
        A button
      </button>
    </main>
  );
}