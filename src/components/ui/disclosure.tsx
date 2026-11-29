import type { ReactNode } from "react";

type DisclosureProps = {
  summary: string;
  className?: string;
  name?: string;
  label?: string;
  children: ReactNode;
};

export function Disclosure({ summary, className, name, label, children }: DisclosureProps) {
  return (
    <details className={className} name={name}>
      <summary aria-label={label}>{summary}</summary>
      {children}
    </details>
  );
}
