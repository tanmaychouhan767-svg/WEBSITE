import { BrandLink } from "./brand-link";

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <BrandLink />
        <small>
          © <span id="year">{new Date().getUTCFullYear()}</span> VAJREX.
          Strategy. Authority. Growth.
        </small>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
