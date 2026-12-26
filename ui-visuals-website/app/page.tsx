import { AlumniSection } from "@/components/sections/AlumniSection";
import { FollowAlongSection } from "@/components/sections/FollowAlongSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InitiativesShowcaseSection } from "@/components/sections/InitiativesShowcaseSection";
import { MilestonesSection } from "@/components/sections/MilestonesSection";
import { OpportunitiesCollageSection } from "@/components/sections/OpportunitiesCollageSection";
import { OriginSection } from "@/components/sections/OriginSection";
import { PeopleSection } from "@/components/sections/PeopleSection";
import { StoryEvolutionSection } from "@/components/sections/StoryEvolutionSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OriginSection />
      <StoryEvolutionSection />
      <OpportunitiesCollageSection />
      <MilestonesSection />
      <InitiativesShowcaseSection />
      <TestimonialsSection />
      <PeopleSection />
      <AlumniSection />
      <FollowAlongSection />
    </>
  );
}
