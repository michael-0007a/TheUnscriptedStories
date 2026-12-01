import { Hero } from "@/components/sections/Hero";
import { Archive } from "@/components/sections/Archive";
import { StoryPreview } from "@/components/StoryPreview";
import { HomeAbout, HomeExperience } from "@/components/HomeChapters";
export default function Home() {
  return (
    <>
      <Hero />
      <StoryPreview />
      <HomeExperience />
      <HomeAbout />
      <Archive preview />
    </>
  );
}
