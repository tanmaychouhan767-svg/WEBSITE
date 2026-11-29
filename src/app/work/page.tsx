import { BookingLink } from "@/components/site/consultation-booking";
import { CreativePortfolio } from "@/components/site/creative-portfolio";
import { portfolioCollections } from "@/content/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const collection = portfolioCollections[0];
export const metadata = pageMetadata(collection.title, collection.description, collection.path);

export default async function Page({ searchParams }: { searchParams: Promise<{ industry?: string | string[] }> }) {
  const { industry } = await searchParams;
  const initialIndustry = typeof industry === "string" && collection.entries.some((project) => project.industries.includes(industry)) ? industry : "";
  const previews = collection.entries.map(({ slug, title, category, industries, formats, cover }) => ({
    slug, title, category, industries, formats, cover,
  }));
  return (
    <section className="wrap interior creative-work">
      <p className="eyebrow">VAJREX portfolio</p>
      <h1>{collection.title}</h1>
      <p>{collection.description} {collection.entries.length === 0 && collection.empty}</p>
      <CreativePortfolio key={initialIndustry} projects={previews} initialIndustry={initialIndustry} />
      <BookingLink>Discuss your growth</BookingLink>
    </section>
  );
}
