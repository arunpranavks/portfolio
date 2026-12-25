import { Column, Heading } from "@/once-ui/components";
import { ContactCard } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { baseURL } from "@/app/resources";
import { blog, person, contact } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";

export const revalidate = 3600; // New Medium posts show within about an hour

export async function generateMetadata() {
  return Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL: baseURL,
    image: `${baseURL}/og?v=4&title=${encodeURIComponent(blog.title)}`,
    path: blog.path,
  });
}

export default function Blog() {
  return (
    <Column maxWidth="s">
      <Schema
        as="blog"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={blog.path}
        image={`${baseURL}/og?v=4&title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/blog`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading as="h1" marginBottom="l" variant="display-strong-s">
        <span className="vivid-text">{blog.heading}</span>
      </Heading>
      <Column
				fillWidth flex={1}>
				<Posts range={[1,1]} thumbnail direction="column"/>
				<Posts range={[2]} thumbnail/>
			</Column>
      {contact.display && <ContactCard />}
    </Column>
  );
}
