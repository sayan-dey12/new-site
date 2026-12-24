import SectionHeader from "../SectionHeader";
//import { Project } from "@/types/project";
import ViewAllButton from "@/components/utils/ViewAllButton";
// import FeaturedProjectsCarousel from "./FeaturedProjectCarousel";
//import {getFeaturedProjects} from "@/lib/featuredPost"
import { CarouselItem } from "@/components/ui/carousel";
import FeaturedCarousel from "@/components/utils/carousel/FeaturedCarousel";
import FeaturedProjectCard from "@/components/utils/project/FeaturedProjectCard";

import { getFeaturedProjects } from "@/lib/projects";

export default async function FeaturedProjectsSection() {
  // const res = await fetch(
  //   `${process.env.NEXT_PUBLIC_BASE_URL}/api/project?`,
  //   { cache: "no-store" }
  // );

  // const result = await res.json();
  // const projects: Project[] = result?.data ?? [];

  // const featuredProjects = projects.filter(
  //   (p) => p.featured === true
  // );

  //const featuredProjects : Project[] = await getFeaturedProjects();

  const featuredProjects = await getFeaturedProjects();

  if (featuredProjects.length === 0) return null;

  return (
    <section className="pb-2">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHeader
          title="Featured Projects"
          subtitle="Selected work reflecting my approach to software architecture, real-world engineering problems, and intelligent product development."
          variant="blue"
        />

        <FeaturedCarousel autoplayDelay={1500}>
          {featuredProjects.map((project) => (
            <CarouselItem
              key={project._id}
              className="basis-full flex"
            >
              <FeaturedProjectCard project={project} />
            </CarouselItem>
          ))}
        </FeaturedCarousel>
      </div>

      <ViewAllButton href="/projects" label="View All Projects" />
      <br /><br />
    </section>
  );
}