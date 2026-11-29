import type { Insight } from "@/content/insights";

export function InsightPhoto({ article, feature = false }: { article: Insight; feature?: boolean }) {
  const image = `/insights/${article.slug}`;
  // Preserve the strict style-src policy by using a native responsive image.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={feature ? "insight-feature" : "insight-cover"} src={`${image}-560.webp`}
    srcSet={`${image}-560.webp 560w, ${image}-1024.webp 1024w`}
    sizes={feature ? "(max-width: 720px) 92vw, 760px" : "(max-width: 720px) 106px, 31vw"}
    alt={article.coverAlt} width={1024} height={512} loading="lazy" decoding="async" />;
}
