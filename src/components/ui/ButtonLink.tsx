import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  /** Set for files, which are downloaded instead of navigated to. */
  download?: boolean;
  children: React.ReactNode;
};

const className =
  "inline-flex min-h-11 items-center justify-center rounded bg-gold px-6 font-semibold text-on-gold transition-colors duration-200 hover:bg-gold-hover active:bg-gold-press active:duration-0";

export function ButtonLink({
  href,
  download = false,
  children,
}: ButtonLinkProps) {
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
