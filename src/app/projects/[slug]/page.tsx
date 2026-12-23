import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/projects";
import ProjectDetailClient from "@/components/ProjectDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project | Al Ikhtisas Al Ouroby" };
  return {
    title: `${project.title} | Al Ikhtisas Al Ouroby`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetailClient project={project} />;
}
