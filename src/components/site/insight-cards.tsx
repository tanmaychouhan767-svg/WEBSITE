import Link from "next/link";
import { InsightPhoto } from "./insight-photo";
import { readingMinutes, type Insight } from "@/content/insights";

export function InsightCards({ articles }: { articles: readonly Insight[] }) {
  return (
    <div className="insight-grid">
      {articles.map((article) => (
        <article className="insight-card" key={article.slug}>
          <InsightPhoto article={article} />
          <div className="insight-copy">
            <p className="eyebrow">{article.category} · {readingMinutes(article)} min read</p>
            <h3><Link href={`/insights/${article.slug}`}>{article.title}</Link></h3>
            <p>{article.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
