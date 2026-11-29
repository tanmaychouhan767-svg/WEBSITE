import Link from "next/link";
import { targetIndustries } from "@/content/industries";
import { BrandLink } from "./brand-link";

export function SiteFooter() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-layout">
          <div className="footer-brand">
            <BrandLink />
            <p>Make your expertise <em>worth finding.</em></p>
          </div>
          <nav aria-label="Explore VAJREX">
            <h2>Explore</h2>
            <Link href="/#services">Services</Link>
            <Link href="/work">Creative portfolio</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/#about">About</Link>
          </nav>
          <nav aria-label="Footer industries">
            <h2>Industries</h2>
            {targetIndustries.map(({ name, slug }) => <Link key={slug} href={`/industries/${slug}`}>{name}</Link>)}
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getUTCFullYear()} VAJREX</small>
          <Link href="/industries/healthcare#questions">Healthcare and privacy</Link>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
