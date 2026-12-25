import { getPosts } from "@/app/utils/utils";
import { defaultItems, listItems } from "@/lib/gallery";
import { home, person } from "@/app/resources/content";
import { baseURL, routes as routesConfig } from "@/app/resources";

export const revalidate = 3600;

const absolute = (src: string) => (src.startsWith("/") ? `${baseURL}${src}` : src);

export default async function sitemap() {
  // Listed so Google Images finds every photo, new uploads included
  const photos = (await listItems().catch(defaultItems)).filter((item) => !item.hidden && !item.deleted);
  const images: Record<string, string[]> = {
    "/": [person.avatar, home.image],
    "/about": [person.avatar],
    "/gallery": photos.map((item) => item.src),
  };

  const blogs = getPosts(["src", "app", "blog", "posts"]).map((post) => ({
    url: `${baseURL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
    ...(post.metadata.image ? { images: [absolute(post.metadata.image)] } : {}),
  }));

  // Cards that only link elsewhere have no page content to index
  const works = getPosts(["src", "app", "work", "projects"]).filter((post) => post.content.trim()).map((post) => ({
    url: `${baseURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
    ...(post.metadata.images?.length ? { images: post.metadata.images.map(absolute) } : {}),
  }));

  // The admin and subscription pages are reachable but must not be advertised to search engines
  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => !/^\/(arena|subscribe)/.test(route) && routesConfig[route as keyof typeof routesConfig],
  );

  const routes = activeRoutes.map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    ...(images[route] ? { images: images[route].map(absolute) } : {}),
  }));

  return [...routes, ...blogs, ...works];
}
