import Link from "next/link";

type AuthSwitchLinkProps = {
  prompt: string;
  href: string;
  label: string;
};

export function AuthSwitchLink({ prompt, href, label }: AuthSwitchLinkProps) {
  return (
    <p className="text-center text-sm text-text-secondary">
      {prompt}{" "}
      <Link
        href={href}
        className="font-semibold text-primary-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong"
      >
        {label}
      </Link>
    </p>
  );
}
