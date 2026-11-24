import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import Callout from "./Callout";

const components = {
  h2: (p: ComponentProps<"h2">) => (
    <h2 className="mt-14 mb-4 font-serif text-3xl font-semibold" {...p} />
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3 className="mt-10 mb-3 font-serif text-2xl font-semibold" {...p} />
  ),
  p: (p: ComponentProps<"p">) => <p className="my-5 text-lg leading-relaxed" {...p} />,
  ul: (p: ComponentProps<"ul">) => (
    <ul className="my-5 list-disc space-y-2 pl-6 text-lg marker:text-terracotta" {...p} />
  ),
  ol: (p: ComponentProps<"ol">) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 text-lg marker:text-terracotta" {...p} />
  ),
  a: ({ href = "", ...p }: ComponentProps<"a">) => (
    <a
      href={href}
      className="text-terracotta-deep underline underline-offset-4"
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...p}
    />
  ),
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote className="my-8 border-l-4 border-sage pl-5 font-serif text-xl italic" {...p} />
  ),
  pre: (p: ComponentProps<"pre">) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg bg-ink p-5 text-sm leading-relaxed text-paper [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-paper"
      {...p}
    />
  ),
  code: (p: ComponentProps<"code">) => (
    <code className="rounded bg-paper-dark px-1.5 py-0.5 text-[0.9em]" {...p} />
  ),
  hr: () => <hr className="my-12 border-ink/15" />,
  img: (p: ComponentProps<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img className="my-8 w-full rounded-lg" loading="lazy" {...p} />
  ),
  Callout,
};

export default function MDXContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}