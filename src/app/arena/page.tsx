import type { Metadata } from "next";
import Arena from "./Arena";

export const metadata: Metadata = { title: "Arena", robots: { index: false, follow: false } };

export default function Page() {
  return <Arena />;
}
