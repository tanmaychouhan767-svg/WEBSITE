import { Industries } from "@/components/site/home-sections";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("Industries", "Strategic growth for established businesses and experts across five sectors.", "/industries");

export default function IndustriesPage() {
  return <Industries standalone />;
}
