import { ArrowIcon } from "./arrow-icon";
import { navigation } from "@/content/home";
import { BrandLink } from "./brand-link";
import { BookingLink } from "./consultation-booking";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header>
      <nav className="wrap" aria-label="Main navigation">
        <BrandLink />
        <MobileNavigation links={navigation} />
        <BookingLink className="btn nav-cta">Let’s talk <ArrowIcon /></BookingLink>
      </nav>
    </header>
  );
}
