"use client";

import { useEffect, useState } from "react";

/** The pages are built ahead of time, so the year is checked again in the browser. */
export function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
