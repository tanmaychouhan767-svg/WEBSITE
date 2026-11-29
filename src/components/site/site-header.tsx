import Link from "next/link";
import { navigation } from "@/content/home";
import { BrandLink } from "./brand-link";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header>
      <nav className="wrap" aria-label="Main navigation">
        <BrandLink />
        <MobileNavigation links={navigation}>
          <Link className="btn nav-cta" href="/#contact">
            {"Let's talk"} <span aria-hidden="true">↗</span>
          </Link>
        </MobileNavigation>
      </nav>
    </header>
  );
}
