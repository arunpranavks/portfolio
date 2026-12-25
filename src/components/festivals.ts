// Every greeting and date for the popup in Festival.tsx.
// Order of priority: moving, fixed, the holiday calendar (/api/today), weekday rules, observances.

export type Picture = "tree" | "lamp" | "pot" | "flag" | "moon" | "spark" | "globe" | "book" | "shield" | "heart";
type Wish = readonly [title: string, message: string, color: string, picture: Picture];

const define = <K extends string>(wishes: Record<K, Wish>) => wishes;

export const wishes = define({
  // Festivals
  christmas: ["Merry Christmas", "Wishing you peace, joy and a warm celebration.", "#0B3D2E", "tree"],
  newyear: ["Happy New Year", "Wishing you a healthy and successful year.", "#141B3D", "spark"],
  pongal: ["Happy Pongal", "May your home overflow with joy and plenty.", "#5A2E0E", "pot"],
  puthandu: ["Happy Tamil New Year", "இனிய புத்தாண்டு நல்வாழ்த்துகள். Also remembering Dr. B. R. Ambedkar on his birthday.", "#3B1F4A", "spark"],
  ugadi: ["Happy Ugadi", "Wishing you a bright and joyful new year.", "#3B1F4A", "spark"],
  shivaratri: ["Happy Maha Shivaratri", "Wishing you peace and strength.", "#1F2147", "moon"],
  holi: ["Happy Holi", "May your year be full of colour.", "#5A1850", "spark"],
  ramnavami: ["Happy Ram Navami", "Wishing you peace and prosperity.", "#5A2E0E", "lamp"],
  mahavir: ["Happy Mahavir Jayanti", "Wishing you peace and compassion.", "#4A2A08", "lamp"],
  goodfriday: ["Good Friday", "Wishing you a peaceful day of reflection.", "#22262E", "moon"],
  eid: ["Eid Mubarak", "Wishing you and your family peace and happiness.", "#0C3B3B", "moon"],
  bakrid: ["Eid al-Adha Mubarak", "Wishing you and your family peace.", "#0C3B3B", "moon"],
  buddha: ["Happy Buddha Purnima", "Wishing you calm and clarity.", "#3D2A08", "moon"],
  rakhi: ["Happy Raksha Bandhan", "Celebrating the bond of care.", "#4A1D45", "spark"],
  janmashtami: ["Happy Janmashtami", "Wishing you joy and devotion.", "#14306A", "lamp"],
  vinayagar: ["Happy Vinayagar Chaturthi", "Wishing you wisdom and new beginnings.", "#4A1D1D", "lamp"],
  onam: ["Happy Onam", "Wishing you abundance and togetherness.", "#0B3D2E", "lamp"],
  ayudha: ["Happy Ayudha Pooja", "Here’s to the tools that help us build.", "#3D2A08", "lamp"],
  dussehra: ["Happy Dussehra", "May good win over evil.", "#4A1D1D", "lamp"],
  diwali: ["Happy Diwali", "May your days be bright and safe.", "#2A1045", "lamp"],
  gurunanak: ["Happy Guru Nanak Jayanti", "Wishing you peace and kindness.", "#3D2A08", "lamp"],

  // National days and birthdays
  republic: ["Happy Republic Day", "Proud to celebrate our Constitution.", "#0F2557", "flag"],
  independence: ["Happy Independence Day", "Jai Hind!", "#0F2557", "flag"],
  gandhi: ["Gandhi Jayanti", "Remembering Mahatma Gandhi and his message of non-violence.", "#0F2557", "flag"],
  youth: ["National Youth Day", "Remembering Swami Vivekananda on his birthday.", "#5A2E0E", "spark"],
  netaji: ["Netaji Jayanti", "Remembering Subhas Chandra Bose on his birthday.", "#0F2557", "flag"],
  science: ["National Science Day", "Celebrating curiosity and the discovery of the Raman effect.", "#141B3D", "spark"],
  technology: ["National Technology Day", "Celebrating the people who build and innovate.", "#141B3D", "spark"],
  doctors: ["Happy Doctors’ Day", "Thank you to the doctors who care for us.", "#0C3B3B", "heart"],
  kamarajar: ["Kamarajar’s Birthday", "Remembering K. Kamaraj and his work for education.", "#3D2A08", "book"],
  kargil: ["Kargil Vijay Diwas", "Honouring the courage of our soldiers.", "#0F2557", "flag"],
  handloom: ["National Handloom Day", "Celebrating India’s weavers and their craft.", "#4A1D45", "spark"],
  space: ["National Space Day", "Remembering the day Chandrayaan-3 landed on the Moon.", "#141B3D", "moon"],
  sports: ["National Sports Day", "Remembering Major Dhyan Chand on his birthday.", "#0B3D2E", "spark"],
  teachers: ["Happy Teachers’ Day", "Thank you to everyone who teaches us.", "#3B1F4A", "book"],
  engineers: ["Happy Engineers’ Day", "Remembering Sir M. Visvesvaraya and everyone who builds.", "#141B3D", "spark"],
  kalam: ["Dr. A.P.J. Abdul Kalam Jayanti", "Remembering a scientist and teacher who inspired millions.", "#0F2557", "book"],
  unity: ["National Unity Day", "Remembering Sardar Vallabhbhai Patel on his birthday.", "#0F2557", "flag"],
  education: ["National Education Day", "Remembering Maulana Abul Kalam Azad on his birthday.", "#3B1F4A", "book"],
  children: ["Happy Children’s Day", "Here’s to curiosity at every age.", "#4A1D45", "heart"],
  constitution: ["Constitution Day", "Celebrating the adoption of India’s Constitution.", "#0F2557", "book"],
  navy: ["Indian Navy Day", "Saluting those who protect our seas.", "#0F2557", "flag"],
  bharathiyar: ["Bharathiyar’s Birthday", "Remembering the poet Subramania Bharati.", "#4A1D1D", "book"],
  maths: ["National Mathematics Day", "Remembering Srinivasa Ramanujan on his birthday.", "#1F2147", "book"],

  // World days
  privacy: ["Data Privacy Day", "A good day to review who can see your data.", "#0C3B3B", "shield"],
  saferinternet: ["Safer Internet Day", "Turn on MFA for one more account today.", "#0C3B3B", "shield"],
  women: ["Happy International Women’s Day", "Celebrating the achievements of women everywhere.", "#4A1D45", "heart"],
  water: ["World Water Day", "Every drop counts.", "#0F3357", "globe"],
  backup: ["World Backup Day", "A backup only counts once you’ve tested the restore.", "#0C3B3B", "shield"],
  health: ["World Health Day", "Wishing you good health.", "#0C3B3B", "heart"],
  earth: ["Happy Earth Day", "Small changes add up.", "#0B3D2E", "globe"],
  labour: ["Happy May Day", "Thank you to everyone whose work keeps things running.", "#4A1D1D", "spark"],
  password: ["World Password Day", "Long, unique and kept in a password manager.", "#0C3B3B", "shield"],
  mothers: ["Happy Mother’s Day", "Thank you to all mothers.", "#4A1D45", "heart"],
  environment: ["World Environment Day", "Let’s look after the place we share.", "#0B3D2E", "globe"],
  fathers: ["Happy Father’s Day", "Thank you to all fathers.", "#141B3D", "heart"],
  yoga: ["International Day of Yoga", "Take a slow, deep breath.", "#3B1F4A", "spark"],
  friendship: ["Happy Friendship Day", "Here’s to the friends who show up.", "#5A2E0E", "heart"],
  mentalhealth: ["World Mental Health Day", "Check in on a friend, and on yourself.", "#0C3B3B", "heart"],
  computersecurity: ["Computer Security Day", "Update, back up and lock your screen.", "#0C3B3B", "shield"],
  humanrights: ["Human Rights Day", "Dignity and respect for everyone.", "#0F2557", "globe"],
});

export type Key = keyof typeof wishes;
export const isKey = (value: unknown): value is Key => typeof value === "string" && Object.hasOwn(wishes, value);

/** Tamil Nadu holiday list. These win over the calendar, which follows the central government list. */
export const moving: Record<string, Key> = {
  "2027-01-15": "pongal", "2027-03-10": "eid", "2027-09-04": "vinayagar", "2027-10-08": "ayudha", "2027-10-28": "diwali",
};

/** Same date every year (MM-DD), and shown even if a festival falls on the same day. */
export const fixed: Record<string, Key> = {
  "01-01": "newyear", "01-26": "republic", "04-14": "puthandu", "08-15": "independence", "10-02": "gandhi", "12-25": "christmas",
};

/** Same date every year (MM-DD), but a festival on the same day comes first. */
export const observances: Record<string, Key> = {
  "01-12": "youth", "01-23": "netaji", "01-28": "privacy", "02-28": "science", "03-08": "women", "03-22": "water",
  "03-31": "backup", "04-07": "health", "04-22": "earth", "05-01": "labour", "05-11": "technology", "06-05": "environment",
  "06-21": "yoga", "07-01": "doctors", "07-15": "kamarajar", "07-26": "kargil", "08-07": "handloom", "08-23": "space",
  "08-29": "sports", "09-05": "teachers", "09-15": "engineers", "10-10": "mentalhealth", "10-15": "kalam", "10-31": "unity",
  "11-11": "education", "11-14": "children", "11-26": "constitution", "11-30": "computersecurity", "12-04": "navy",
  "12-10": "humanrights", "12-11": "bharathiyar", "12-22": "maths",
};

/** For example, the second Sunday of May. Weekdays: 0 is Sunday. */
const weekdayRules: { month: number; nth: number; weekday: number; key: Key }[] = [
  { month: 2, nth: 2, weekday: 2, key: "saferinternet" },
  { month: 5, nth: 1, weekday: 4, key: "password" },
  { month: 5, nth: 2, weekday: 0, key: "mothers" },
  { month: 6, nth: 3, weekday: 0, key: "fathers" },
  { month: 8, nth: 1, weekday: 0, key: "friendship" },
];

export function weekdayGreeting(date: string): Key | undefined {
  const day = new Date(`${date}T00:00:00Z`);
  return weekdayRules.find(
    (rule) =>
      rule.month === day.getUTCMonth() + 1 &&
      rule.weekday === day.getUTCDay() &&
      rule.nth === Math.ceil(day.getUTCDate() / 7),
  )?.key;
}

/** Names used by the public holiday calendar. */
export const calendarNames: [RegExp, Key][] = [
  [/diwali|deepavali/i, "diwali"],
  [/pongal/i, "pongal"],
  [/^holi$/i, "holi"],
  [/eid.?ul.?fit|ramzan id/i, "eid"],
  [/adha\b|bakrid/i, "bakrid"],
  [/ganesh|vinayaka? chaturthi/i, "vinayagar"],
  [/janmashtami/i, "janmashtami"],
  [/maha navami/i, "ayudha"],
  [/dussehra/i, "dussehra"],
  [/shiva?ratri/i, "shivaratri"],
  [/rama? navami/i, "ramnavami"],
  [/ugadi/i, "ugadi"],
  [/^onam/i, "onam"],
  [/raksha bandhan/i, "rakhi"],
  [/guru nanak/i, "gurunanak"],
  [/buddha|vesak/i, "buddha"],
  [/mahavir/i, "mahavir"],
  [/good friday/i, "goodfriday"],
];
