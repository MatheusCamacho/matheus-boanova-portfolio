import { CaseStudyPage, caseStudyMetadata } from "@/components/CaseStudyPage";
import { caseStudies } from "@/data/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return caseStudyMetadata("en", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <CaseStudyPage locale="en" slug={(await params).slug} />;
}
