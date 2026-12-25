import { NextResponse } from "next/server";
import { baseURL } from "@/app/resources";
import { getPosts } from "@/app/utils/utils";
import { isAdmin } from "@/lib/arena";
import { mediumPosts, sameTitle } from "@/lib/medium";

export const dynamic = "force-dynamic";

/** Every case study on the site, and whether Medium has a story with the same title */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Your sign-in ended. Sign in again." }, { status: 401 });
  const stories = await mediumPosts();
  const items = getPosts(["src", "app", "work", "projects"])
    .filter((post) => post.content.trim())
    .sort((a, b) => +new Date(b.metadata.publishedAt) - +new Date(a.metadata.publishedAt))
    .map(({ slug, metadata }) => ({
      title: metadata.title,
      url: `${baseURL}/work/${slug}`,
      story: stories.find((story) => sameTitle(story.title, metadata.title))?.link ?? null,
    }));
  return NextResponse.json({ items });
}
