import { ProjectCollection } from "@/components/portfolio/Portfolio";
import { Column, Heading } from "@/once-ui/components";
import { baseURL } from "@/app/resources";
import { about, person, work } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `${baseURL}/og?v=4&title=${encodeURIComponent(work.title)}`,
    path: work.path,
  });
}

export default function Work() {
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`${baseURL}/og?v=4&title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading as="h1" variant="display-strong-s" marginBottom="l">
        <span className="vivid-text">{work.heading}</span>
      </Heading>
      <ProjectCollection />
      <Heading as="h2" variant="display-strong-xs" marginTop="xl" marginBottom="l"><span className="vivid-text">More case studies</span></Heading>
      <Projects />
    </Column>
  );
}
