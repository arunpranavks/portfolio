import { Column, Heading, Text } from "@/once-ui/components";
import { baseURL } from "@/app/resources";
import { about, person, play } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";
import { BuildPipeline } from "@/components/play/BuildPipeline";
import { Quiz } from "@/components/play/Quiz";
import { SpotMisconfig } from "@/components/play/SpotMisconfig";

export async function generateMetadata() {
  return Meta.generate({
    title: play.title,
    description: play.description,
    baseURL,
    image: `${baseURL}/og?title=${encodeURIComponent(play.title)}`,
    path: play.path,
  });
}

export default function Play() {
  return (
    <Column maxWidth="s" gap="32">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={play.path}
        title={play.title}
        description={play.description}
        image={`${baseURL}/og?title=${encodeURIComponent(play.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column gap="8">
        <Heading as="h1" variant="display-strong-s">
          {play.heading}
        </Heading>
        <Text onBackground="neutral-weak">{play.description}</Text>
      </Column>
      <SpotMisconfig />
      <Quiz />
      <BuildPipeline />
    </Column>
  );
}
