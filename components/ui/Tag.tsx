export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-paper-dark px-3 py-1 text-xs font-medium text-ink-soft">
      {children}
    </span>
  );
}