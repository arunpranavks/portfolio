import { Column } from "@/once-ui/components";
import { baseURL } from "@/app/resources";
import { about, person, play } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";
import { Arcade } from "@/components/play/Arcade";

export async function generateMetadata() {
  return Meta.generate({
    title: play.title,
    description: play.description,
    baseURL,
    image: `${baseURL}/og?v=3&title=${encodeURIComponent(play.title)}`,
    path: play.path,
  });
}

export default function Play() {
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={play.path}
        title={play.title}
        description={play.description}
        image={`${baseURL}/og?v=3&title=${encodeURIComponent(play.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Arcade title={play.heading} intro={play.intro} />
    </Column>
  );
}
