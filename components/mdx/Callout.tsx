export default function Callout({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="my-8 rounded-lg border-l-4 border-terracotta bg-highlight/30 p-5">
      {title && <p className="font-hand text-2xl text-terracotta-deep">{title}</p>}
      <div className="text-ink [&>p]:my-0">{children}</div>
    </aside>
  );
}