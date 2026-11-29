import Link from "next/link";
import { BrandLink } from "./brand-link";

export function SiteFooter() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-layout">
          <div><BrandLink /><p>Strategy-led marketing for meaningful growth.</p></div>
          <nav aria-label="Footer navigation">
            <Link href="/#services">Services</Link>
            <Link href="/#industries">Industries</Link>
            <Link href="/work">Creative portfolio</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/#about">About</Link>
          </nav>
          <Link className="btn secondary" href="/#contact">Book a consultation <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getUTCFullYear()} VAJREX</small>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
