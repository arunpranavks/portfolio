import { Flex, Heading } from "@/once-ui/components";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { baseURL } from "@/app/resources";
import { gallery, person } from "@/app/resources/content";
import { Meta, Schema } from "@/once-ui/modules";
import { defaultItems, listItems } from "@/lib/gallery";

export const revalidate = 3600; // Changes made in /arena show at once

export async function generateMetadata() {
  return Meta.generate({
    title: gallery.title,
    description: gallery.description,
    baseURL: baseURL,
    image: `${baseURL}/og?v=4&title=${encodeURIComponent(gallery.title)}`,
    path: gallery.path,
  });
}

export default async function Gallery() {
  // If storage is unavailable, the default photos still show
  const photos = (await listItems().catch(defaultItems)).filter((item) => !item.hidden && !item.deleted);
  return (
    <Flex maxWidth="l" direction="column" gap="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`${baseURL}/og?v=4&title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: gallery.title,
            url: `${baseURL}${gallery.path}`,
            image: photos.map((item) => ({
              "@type": "ImageObject",
              contentUrl: item.src.startsWith("/") ? `${baseURL}${item.src}` : item.src,
              name: item.alt,
              caption: item.title,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Heading as="h1" variant="display-strong-s">
        <span className="vivid-text">{gallery.heading}</span>
      </Heading>
      <MasonryGrid items={photos} />
    </Flex>
  );
}
