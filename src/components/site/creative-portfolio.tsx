"use client";

import Link from "next/link";
import { useState } from "react";
import { creativeCategories, creativeFormats, type CreativeProject } from "@/content/portfolio";
import { targetIndustries } from "@/content/industries";
import { PortfolioPicture } from "./portfolio-media";

export type CreativePreview = Pick<CreativeProject, "slug" | "title" | "category" | "industries" | "formats" | "cover">;

export function CreativePortfolio({ projects, initialIndustry }: { projects: readonly CreativePreview[]; initialIndustry: string }) {
  const [industry, setIndustry] = useState(initialIndustry);
  const [format, setFormat] = useState("");
  const matches = projects.filter((project) =>
    (!industry || project.industries.includes(industry)) &&
    (!format || project.formats.some((tag) => tag === format)),
  );

  return (
    <>
      {projects.length > 0 && (
        <div className="creative-filters">
          <label>Industry <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
            <option value="">All industries</option>
            {targetIndustries.filter(({ slug }) => projects.some((project) => project.industries.includes(slug)))
              .map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
          </select></label>
          <label>Format <select value={format} onChange={(event) => setFormat(event.target.value)}>
            <option value="">All formats</option>
            {creativeFormats.filter((tag) => projects.some((project) => project.formats.includes(tag)))
              .map((tag) => <option key={tag}>{tag}</option>)}
          </select></label>
          <p role="status">{matches.length} {matches.length === 1 ? "project" : "projects"}</p>
        </div>
      )}
      {creativeCategories.map(({ id, name, description, layout }) => {
        const entries = matches.filter(({ category }) => category === id);
        return (
          <section className={`creative-section creative-${layout}`} key={id} aria-labelledby={id}>
            <div><h2 id={id}>{name}</h2><p>{description}</p></div>
            {entries.length ? (
              <ul className="creative-grid">{entries.map(({ slug, title, cover }) => (
                <li key={slug}><Link href={`/work/${slug}`}>
                  <PortfolioPicture image={cover} /><strong>{title}</strong>
                </Link></li>
              ))}</ul>
            ) : <p className="creative-empty">{projects.length && (industry || format) ? "No matching work in this section." : "Approved examples forthcoming."}</p>}
          </section>
        );
      })}
    </>
  );
}
