import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  /** Set for files, which are downloaded instead of navigated to. */
  download?: boolean;
  children: React.ReactNode;
};

const variants = {
  primary: "border-accent bg-accent text-on-accent hover:opacity-90",
  secondary: "border-line hover:border-accent",
};

export function ButtonLink({
  href,
  variant,
  download = false,
  children,
}: ButtonLinkProps) {
  const className = `inline-block rounded-md border px-5 py-2.5 font-medium transition ${variants[variant]}`;

  return download ? (
    <a href={href} download className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
