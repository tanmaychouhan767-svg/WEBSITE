import { PortfolioPage } from "@/components/site/portfolio-page";
import { portfolioCollections } from "@/content/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

const collection = portfolioCollections[1];
export const metadata = pageMetadata(collection.title, collection.description, collection.path);

export default function Page() {
  return <PortfolioPage collection={collection} />;
}
