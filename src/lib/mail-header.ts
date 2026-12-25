/** The titles the email header picture can show, one entry per line */
export const headerTitles = {
  wish: ["Quote and Wish", "of the Day"],
  quote: ["Quote", "of the Day"],
  confirm: ["Confirm your", "subscription"],
} as const;

export type Header = keyof typeof headerTitles;
export const isHeader = (value: unknown): value is Header => typeof value === "string" && Object.hasOwn(headerTitles, value);

/** "2026-12-25" as ["Friday", "25 December 2026"], or null when it is not a real date */
export function longDate(date: string): [weekday: string, day: string] | null {
  const time = new Date(`${date}T00:00:00Z`);
  if (!/^20\d\d-\d\d-\d\d$/.test(date) || Number.isNaN(+time) || time.toISOString().slice(0, 10) !== date) return null;
  const show = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(time);
  return [show({ weekday: "long" }), show({ day: "numeric", month: "long", year: "numeric" })];
}
