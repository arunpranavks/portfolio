import { baseURL } from "@/app/resources";
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${baseURL}/sitemap.xml`,
  };
}
