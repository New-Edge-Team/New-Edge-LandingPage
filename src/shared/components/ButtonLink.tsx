import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

const variants: Record<Variant, string> = {
  primary: "bg-brand-lime text-white hover:bg-brand-lime-dark",
  secondary:
    "border border-brand-forest/40 bg-white text-brand-ink hover:bg-brand-mist",
};

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-w-44 items-center justify-center rounded-md px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-lime ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
