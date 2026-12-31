import { caseStudies, getCaseStudy } from "@/data/projects";
import { profile } from "@/data/profile";
import { ogSize, renderCard } from "@/lib/og";

export const alt = `Case study by ${profile.name}`;
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getCaseStudy((await params).slug);
  return renderCard(project?.name ?? "Case study", project?.category ?? profile.title);
}
