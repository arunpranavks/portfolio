import type { Metadata } from "next";
import Arena from "./Arena";

export const metadata: Metadata = { title: "Arena", description: "Private admin page.", alternates: { canonical: "/arena" }, robots: { index: false, follow: false } };

export default function Page() {
  return <Arena />;
}
