import Link from "next/link";

type TextLinkProps = { href: string; children: React.ReactNode };

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link href={href} className="site-link">
      {children}
    </Link>
  );
}
