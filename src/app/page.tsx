import {
  About,
  Approach,
  Contact,
  Faq,
  Hero,
  Industries,
  Insights,
  Services,
  Work,
} from "@/components/site/home-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

// Refresh the statically rendered footer year without hydrating it in the browser.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <Approach />
        <Industries />
        <Work />
        <Insights />
        <About />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
