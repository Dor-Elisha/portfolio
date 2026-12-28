import Link from "next/link";

type TextLinkProps = { href: string; children: React.ReactNode };

export function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      className="font-medium text-accent underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}
