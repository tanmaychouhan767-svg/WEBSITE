import type { ReactNode } from "react";

type DisclosureProps = {
  summary: string;
  className?: string;
  children: ReactNode;
};

export function Disclosure({ summary, className, children }: DisclosureProps) {
  return (
    <details className={className}>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}
