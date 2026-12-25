import { NextResponse } from "next/server";
import { baseURL } from "@/app/resources";
import { getPosts } from "@/app/utils/utils";
import { isAdmin } from "@/lib/arena";
import { mediumPosts, sameTitle } from "@/lib/medium";

export const dynamic = "force-dynamic";

export type Entry = { title: string; date: string; url: string | null; story: string | null };

/** Every case study and blog post, and whether Medium has a story with the same title */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Your sign-in ended. Sign in again." }, { status: 401 });
  const stories = await mediumPosts();
  const listed = (folder: string, path: string): Entry[] =>
    getPosts(["src", "app", ...folder.split("/")])
      .filter((post) => post.content.trim())
      .map(({ slug, metadata }) => ({
        title: metadata.title,
        date: metadata.publishedAt ?? "", // Some case studies have none
        url: `${baseURL}/${path}/${slug}`,
        story: stories.find((story) => sameTitle(story.title, metadata.title))?.link ?? null,
      }))
      .sort((a, b) => b.date.localeCompare(a.date));

  const studies = listed("work/projects", "work");
  const blogs = listed("blog/posts", "blog");
  const mediumOnly: Entry[] = stories
    .filter((story) => ![...studies, ...blogs].some((entry) => entry.story === story.link))
    .map(({ title, publishedAt, link }) => ({ title, date: publishedAt, url: null, story: link }));
  return NextResponse.json({ studies, blogs, mediumOnly });
}
