import { InsightCards } from "@/components/site/insight-cards";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Practical perspectives on authority, marketing and customer acquisition.";
export const metadata = pageMetadata("Insights", description, "/insights");

export default function InsightsPage() {
  return (
    <section className="wrap interior">
      <h1>Insights</h1>
      <p>{description}</p>
      <InsightCards articles={articles} />
    </section>
  );
}
