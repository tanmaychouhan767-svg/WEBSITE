import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingLink } from "@/components/site/consultation-booking";
import { portfolioCollections } from "@/content/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };
const { entries } = portfolioCollections[1];

export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}

async function getCaseStudy(params: Props["params"]) {
  const { slug } = await params;
  return entries.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const entry = await getCaseStudy(params);
  return pageMetadata(entry.title, entry.challenge, `/case-studies/${entry.slug}`, "article");
}

export default async function CaseStudyPage({ params }: Props) {
  const entry = await getCaseStudy(params);
  return (
    <article className="wrap interior reading">
      <Link className="text-link" href="/case-studies">← Case studies</Link>
      <p className="eyebrow">{entry.clientDisplayName}</p>
      <h1>{entry.title}</h1>
      {[["Challenge", entry.challenge], ["Strategy", entry.strategy], ["Execution", entry.execution]].map(([title, copy]) => (
        <section key={title}><h2>{title}</h2><p>{copy}</p></section>
      ))}
      <section><h2>Verified outcomes</h2><ul>{entry.verifiedOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></section>
      <BookingLink>Discuss your growth</BookingLink>
    </article>
  );
}
