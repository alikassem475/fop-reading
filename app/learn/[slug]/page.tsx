import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IssuePage from "@/components/IssuePage";
import { ISSUES } from "@/content/issues";

// One page per entry in content/issues.ts, e.g. /learn/gaza/
export const dynamicParams = false;

export function generateStaticParams() {
  return ISSUES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const issue = ISSUES.find((i) => i.slug === slug);
  return { title: issue ? issue.title : "Learn" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issue = ISSUES.find((i) => i.slug === slug);
  if (!issue) notFound();
  return <IssuePage issue={issue} />;
}
