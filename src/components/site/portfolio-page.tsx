import { ArrowIcon } from "./arrow-icon";
import Link from "next/link";
import { BookingLink } from "./consultation-booking";
import type { portfolioCollections } from "@/content/portfolio";

export function PortfolioPage({ collection }: { collection: (typeof portfolioCollections)[number] }) {
  return (
    <section className="wrap interior">
      <h1>{collection.title}</h1>
      <p>{collection.description}</p>
      {collection.entries.length ? (
        <ul className="portfolio-list">
          {collection.entries.map(({ slug, title }) => (
            <li key={slug}><Link href={`${collection.path}/${slug}`}>{title}</Link></li>
          ))}
        </ul>
      ) : <p className="tile">{collection.empty}</p>}
      <BookingLink>Discuss your growth <ArrowIcon /></BookingLink>
    </section>
  );
}
