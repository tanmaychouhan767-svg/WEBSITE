import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightPhoto } from "@/components/site/insight-photo";
import { InsightCards } from "@/components/site/insight-cards";
import { articles, readingMinutes } from "@/content/insights";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function findArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const article = await findArticle(params);
  return pageMetadata(article.title, article.summary, `/insights/${article.slug}`, "article");
}

export default async function InsightPage({ params }: Props) {
  const article = await findArticle(params);
  return (
    <div className="wrap interior">
      <article className="reading">
        <Link className="text-link" href="/insights">← All insights</Link>
        <p className="eyebrow">{article.category} · {readingMinutes(article)} min read</p>
        <h1>{article.title}</h1>
        <p className="dek">{article.summary}</p>
        <InsightPhoto article={article} feature />
        {article.sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </article>
      <section className="related">
        <h2>Related insights</h2>
        <InsightCards articles={articles.filter(({ slug }) => slug !== article.slug)} />
      </section>
    </div>
  );
}
