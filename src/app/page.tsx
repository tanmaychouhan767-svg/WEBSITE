import { site } from "@/content/home";
import { siteUrl } from "@/lib/site-config";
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
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VAJREX",
    description: site.description,
    ...(siteUrl && {
      "@id": new URL("/#organization", siteUrl).href,
      url: siteUrl.href,
      logo: new URL("/icon.svg", siteUrl).href,
    }),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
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
