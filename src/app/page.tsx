import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Experience } from "@/components/sections/Experience";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Experience />
      <FeaturedWork />
      <Contact />
    </>
  );
}
