import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Marquee } from "@/components/sections/Marquee";
import { Archive } from "@/components/sections/Archive";
import { StoryPreview } from "@/components/StoryPreview";
import {
  HomeAbout,
  HomeExperience,
  HomeQuestions,
} from "@/components/HomeChapters";
export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Marquee />
      <StoryPreview />
      <HomeAbout />
      <HomeExperience />
      <Archive preview />
      <HomeQuestions />
    </>
  );
}
