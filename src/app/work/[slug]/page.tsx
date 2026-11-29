import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingLink } from "@/components/site/consultation-booking";
import { ProjectMedia } from "@/components/site/portfolio-media";
import { creativeProjects } from "@/content/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return creativeProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return creativeProjects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(project.title, project.description, `/work/${project.slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  return (
    <section className="wrap interior">
      <Link href="/work" className="text-link">← Creative portfolio</Link>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <div className="project-gallery">
        {project.media.map((media) => <ProjectMedia key={media.title} media={media} />)}
      </div>
      {project.rights.credit && <p>{project.rights.credit}</p>}
      <BookingLink>Discuss your growth</BookingLink>
    </section>
  );
}
