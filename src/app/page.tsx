import { baseURL } from "@/app/resources";
import { home, person, about } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";
import Portfolio from "@/components/portfolio/Portfolio";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
  });
}

export default function Home() {
  return <><Schema as="website" baseURL={baseURL} path={home.path} title={home.title} description={home.description} image={`${baseURL}${home.image}`} author={{name: person.name, url: `${baseURL}${about.path}`, image: `${baseURL}${person.avatar}`}} /><Portfolio /></>;
}
