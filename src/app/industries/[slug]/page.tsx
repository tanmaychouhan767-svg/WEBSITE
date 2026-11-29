import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingLink } from "@/components/site/consultation-booking";
import { IndustryArt } from "@/components/site/industry-art";
import { Disclosure } from "@/components/ui/disclosure";
import { targetIndustries } from "@/content/industries";
import { creativeProjects, portfolioCollections } from "@/content/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return targetIndustries.map(({ slug }) => ({ slug }));
}

async function getIndustry(params: Props["params"]) {
  const { slug } = await params;
  return targetIndustries.find((industry) => industry.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const industry = await getIndustry(params);
  return pageMetadata(`Growth marketing for ${industry.name}`, industry.summary, `/industries/${industry.slug}`);
}

export default async function IndustryPage({ params }: Props) {
  const industry = await getIndustry(params);
  const relatedWork = creativeProjects.filter(({ industries }) => industries.includes(industry.slug));
  const relatedCases = portfolioCollections[1].entries.filter(({ industries }) => industries?.includes(industry.slug));
  return (
    <>
      <section className={`industry-hero dark industry-${industry.slug}`}>
        <div className="wrap industry-hero-layout">
          <div>
            <Link href="/industries" className="eyebrow">← All industries</Link>
            <p className="eyebrow industry-name">{industry.name}</p>
            <h1>{industry.headline}</h1>
            <p>{industry.summary}</p>
            <BookingLink>Discuss your growth</BookingLink>
          </div>
          <IndustryArt slug={industry.slug} />
        </div>
      </section>
      <section className="wrap industry-content">
        <div className="editorial"><h2>The opportunity</h2><p>{industry.opportunity}</p></div>
        <h2>From research to execution</h2>
        <div className="paired">
          {[
            ["Research and positioning", industry.plan],
            ["Content production", industry.production],
            ["Performance marketing", industry.distribution],
            ["Measurement and optimization", industry.measurement],
          ].map(([title, copy]) => <article className="tile" key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="editorial">
          <div>
            <h2>Work and case studies</h2>
            {relatedWork.length + relatedCases.length === 0 && <p>Approved examples will appear as they become available.</p>}
          </div>
          <div>
            {relatedWork.map(({ title, slug }) => <div key={slug}><Link className="text-link" href={`/work/${slug}`}>{title}</Link></div>)}
            {relatedCases.map(({ title, slug }) => <div key={slug}><Link className="text-link" href={`/case-studies/${slug}`}>{title}</Link></div>)}
            <Link className="text-link" href={`/work?industry=${industry.slug}`}>Browse creative work</Link><br />
            <Link className="text-link" href="/case-studies">Browse case studies</Link>
          </div>
        </div>
        <div className="editorial" id="questions">
          <h2>Common questions</h2>
          <div>{industry.faq.map(([question, answer]) => (
            <Disclosure key={question} name="industry-faq" className="faq" summary={question}><p>{answer}</p></Disclosure>
          ))}</div>
        </div>
      </section>
    </>
  );
}
