import { navigation } from "@/content/home";
import { BrandLink } from "./brand-link";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header>
      <nav className="wrap" aria-label="Main navigation">
        <BrandLink />
        <MobileNavigation links={navigation}>
          <a className="btn nav-cta" href="#contact">
            {"Let's talk"} <span aria-hidden="true">↗</span>
          </a>
        </MobileNavigation>
      </nav>
    </header>
  );
}
