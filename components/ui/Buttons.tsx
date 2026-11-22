import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "text";
  className?: string;
};

const styles = {
  primary:
    "bg-terracotta text-paper hover:bg-terracotta-deep px-6 py-3",
  outline:
    "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper px-6 py-3",
  text: "text-terracotta-deep underline-offset-4 hover:underline py-2",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${styles[variant]} ${className}`;

  // Internal pages use Next's Link (fast navigation).
  // Everything else (mailto:, tel:, other websites) uses a normal <a>.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}