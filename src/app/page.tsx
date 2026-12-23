import type { Metadata } from "next";
import { resolveHeroVideoSource } from "@/lib/media.server";
import { getFeaturedResidences } from "@/lib/services/residences";
import { Hero } from "@/components/home/Hero";
import { BrandStory } from "@/components/home/BrandStory";
import { FeaturedResidences } from "@/components/home/FeaturedResidences";
import { CinematicShowcase } from "@/components/home/CinematicShowcase";
import { Philosophy } from "@/components/home/Philosophy";
import { Statistics } from "@/components/home/Statistics";
import { Lifestyle } from "@/components/home/Lifestyle";
import { ArchitecturalBriefStudio } from "@/components/home/ArchitecturalBriefStudio";
import { ContactCTA } from "@/components/home/ContactCTA";
import { KineticRibbon } from "@/components/motion/KineticRibbon";

export const metadata: Metadata = {
  title: "AUREL ESTATES | Beyond Living. Into Architecture.",
  description:
    "Contemporary luxury villa concepts in Coimbatore, Tamil Nadu inspired by nature, stone, timber, and quiet architectural permanence. Fictional demonstration experience.",
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const [featuredResidences, videoSrc] = await Promise.all([
    getFeaturedResidences(),
    Promise.resolve(resolveHeroVideoSource()),
  ]);

  return (
    <>
      <Hero videoSrc={videoSrc} residences={featuredResidences} />
      <KineticRibbon />
      <BrandStory />
      <FeaturedResidences residences={featuredResidences} />
      <CinematicShowcase />
      <Philosophy />
      <Statistics />
      <Lifestyle />
      <ArchitecturalBriefStudio residences={featuredResidences} />
      <ContactCTA />
    </>
  );
}
