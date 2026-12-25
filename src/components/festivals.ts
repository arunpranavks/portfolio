// Every greeting and date for the popup in Festival.tsx.
// A date shows everything that falls on it, in this order: moving, fixed, the holiday calendar (/api/today),
// weekday rules, observances, then days.ts. The popup and the daily email also show a line from quotes.ts.

import { days } from "./days";

/** Quotes have no detail */
export type Wish = readonly [title: string, message: string, detail?: string];

const define = <K extends string>(wishes: Record<K, Wish>) => wishes;

const festivals = define({
  christmas: ["Merry Christmas", "Wishing you peace, joy and a warm celebration.", "Christians celebrate the birth of Jesus Christ on this day."],
  newyear: ["Happy New Year", "Wishing you a healthy and successful year.", "The first day of the Gregorian calendar."],
  pongal: ["Happy Pongal", "May your home overflow with joy and plenty.", "The Tamil harvest festival that thanks the Sun, the land and cattle."],
  puthandu: ["Happy Tamil New Year", "இனிய புத்தாண்டு நல்வாழ்த்துகள்.", "The first day of the Tamil month of Chithirai."],
  ugadi: ["Happy Ugadi", "Wishing you a bright and joyful new year.", "New Year for Telugu and Kannada families, welcomed with a six-taste pachadi."],
  shivaratri: ["Happy Maha Shivaratri", "Wishing you peace and strength.", "A night of prayer and fasting for Lord Shiva."],
  holi: ["Happy Holi", "May your year be full of colour.", "The spring festival of colours."],
  ramnavami: ["Happy Ram Navami", "Wishing you peace and prosperity.", "Celebrates the birth of Lord Rama."],
  mahavir: ["Happy Mahavir Jayanti", "Wishing you peace and compassion.", "Celebrates the birth of Mahavira, the 24th Tirthankara of Jainism."],
  goodfriday: ["Good Friday", "Wishing you a peaceful day of reflection.", "Christians remember the crucifixion of Jesus Christ."],
  eid: ["Eid Mubarak", "Wishing you and your family peace and happiness.", "Eid al-Fitr marks the end of the fasting month of Ramadan."],
  bakrid: ["Eid al-Adha Mubarak", "Wishing you and your family peace.", "The festival of sacrifice, celebrated at the time of the Hajj pilgrimage."],
  buddha: ["Happy Buddha Purnima", "Wishing you calm and clarity.", "Marks the birth of Gautama Buddha."],
  rakhi: ["Happy Raksha Bandhan", "Celebrating the bond of care.", "Sisters tie a rakhi on their brothers’ wrists."],
  janmashtami: ["Happy Janmashtami", "Wishing you joy and devotion.", "Celebrates the birth of Lord Krishna."],
  vinayagar: ["Happy Vinayagar Chaturthi", "Wishing you wisdom and new beginnings.", "Celebrates the birth of Lord Ganesha."],
  onam: ["Happy Onam", "Wishing you abundance and togetherness.", "Kerala’s harvest festival, which welcomes King Mahabali home."],
  ayudha: ["Happy Ayudha Pooja", "Here’s to the tools that help us build.", "A day to clean, rest and honour the tools we work with."],
  dussehra: ["Happy Dussehra", "May good win over evil.", "Marks Lord Rama’s victory over Ravana."],
  diwali: ["Happy Diwali", "May your days be bright and safe.", "The festival of lights, celebrated across India."],
  gurunanak: ["Happy Guru Nanak Jayanti", "Wishing you peace and kindness.", "Celebrates the birth of Guru Nanak, the founder of Sikhism."],

  bhogi: ["Happy Bhogi", "Out with the old, in with the new.", "The day before Pongal, when homes are cleaned and old things let go."],
  thiruvalluvar: ["Thiruvalluvar Day", "Remembering the poet whose Thirukkural still guides us. Happy Mattu Pongal.", "The Thirukkural has 1,330 couplets on virtue, wealth and love."],
  kaanum: ["Happy Kaanum Pongal", "Wishing you a joyful day with family and friends.", "The last day of Pongal, for visiting family and going out together."],
  sankranti: ["Happy Makar Sankranti", "Wishing you warmth, light and a good harvest.", "Marks the Sun’s move into Capricorn."],
  gobindsingh: ["Guru Gobind Singh Jayanti", "Wishing you courage and kindness.", "The tenth Sikh Guru founded the Khalsa in 1699."],
  ramadan: ["Ramadan Mubarak", "Wishing you a peaceful and blessed month.", "A month of fasting from dawn to sunset, prayer and charity."],
  vasant: ["Happy Vasant Panchami", "Wishing you learning, music and a bright spring.", "Marks the coming of spring and honours Goddess Saraswati."],
  ravidas: ["Guru Ravidas Jayanti", "Remembering his message of equality.", "Guru Ravidas was a poet-saint of the Bhakti movement."],
  dayanand: ["Maharishi Dayanand Saraswati Jayanti", "Remembering a reformer who believed in education.", "He founded the Arya Samaj in 1875."],
  gudipadwa: ["Happy Gudi Padwa", "Wishing you a joyful new year.", "The Marathi New Year, welcomed by raising a gudi at home."],
  chetichand: ["Happy Cheti Chand", "Wishing you peace and prosperity in the new year.", "The Sindhi New Year, which honours Jhulelal."],
  vishu: ["Happy Vishu", "Wishing you a year of plenty.", "The Malayali New Year, which begins with the Vishukkani."],
  vaisakhi: ["Happy Vaisakhi", "Wishing you joy and a good harvest.", "A harvest festival that also marks the founding of the Khalsa in 1699."],
  bihu: ["Happy Bihu", "Wishing you a joyful new year and a good harvest.", "Rongali Bihu is the Assamese New Year."],
  muharram: ["Muharram", "Wishing you a peaceful day of remembrance.", "The first month of the Islamic year. Ashura falls on its tenth day."],
  rathyatra: ["Happy Rath Yatra", "Wishing you joy and devotion.", "The chariot festival of Lord Jagannath in Puri."],
  parsi: ["Navroz Mubarak", "Wishing the Parsi community a happy new year.", "New Year for the Parsi community."],
  milad: ["Milad un-Nabi Mubarak", "Wishing you peace and compassion.", "Marks the birth of the Prophet Muhammad."],
  navratri: ["Happy Navratri", "Wishing you nine nights of joy and strength.", "Nine nights that honour Goddess Durga in her many forms."],
  durga: ["Happy Durga Puja", "Wishing you strength and celebration.", "Celebrates Goddess Durga’s victory over Mahishasura."],
  valmiki: ["Maharishi Valmiki Jayanti", "Remembering the poet of the Ramayana.", "Valmiki is honoured as the first poet of Sanskrit."],
  karwa: ["Happy Karwa Chauth", "Wishing you love and togetherness.", "Many married women fast until they see the Moon."],
  naraka: ["Happy Naraka Chaturdashi", "May light win over darkness.", "Marks the defeat of the demon Narakasura."],
  govardhan: ["Happy Govardhan Puja", "Wishing you gratitude and plenty.", "Recalls Lord Krishna lifting Govardhan Hill to shelter his people."],
  bhaidooj: ["Happy Bhai Dooj", "Celebrating the bond between brothers and sisters.", "Celebrated just after Diwali by brothers and sisters."],
  chhath: ["Happy Chhath Puja", "Wishing you health and happiness.", "Devotees offer prayers to the rising and setting Sun."],
  tegh: ["Guru Tegh Bahadur’s Martyrdom Day", "Remembering his sacrifice for the freedom of others.", "He was the ninth Sikh Guru."],
  hazratali: ["Hazrat Ali’s Birthday", "Wishing you wisdom and peace.", "Ali was the cousin and son-in-law of the Prophet Muhammad."],
  christmaseve: ["Happy Christmas Eve", "Wishing you a warm and peaceful evening.", "The evening before Christmas Day."],
});

export const wishes = {
  ...festivals,
  ...define({
  // National days and birthdays
  republic: ["Happy Republic Day", "Proud to celebrate our Constitution.", "India’s Constitution came into force on this day in 1950."],
  independence: ["Happy Independence Day", "Jai Hind!", "India became independent on this day in 1947."],
  gandhi: ["Gandhi Jayanti", "Remembering Mahatma Gandhi and his message of non-violence.", "Also marked worldwide as the International Day of Non-Violence. Lived 1869 to 1948."],
  youth: ["National Youth Day", "Remembering Swami Vivekananda on his birthday.", "Swami Vivekananda spoke for India in Chicago in 1893. Lived 1863 to 1902."],
  netaji: ["Netaji Jayanti", "Remembering Subhas Chandra Bose on his birthday.", "Leader of the Indian National Army. Born in 1897."],
  science: ["National Science Day", "Celebrating curiosity and the discovery of the Raman effect.", "Marks C. V. Raman’s discovery on 28 February 1928."],
  technology: ["National Technology Day", "Celebrating the people who build and innovate.", "Marks India’s nuclear tests at Pokhran in 1998."],
  doctors: ["Happy Doctors’ Day", "Thank you to the doctors who care for us.", "Held on the birthday of Dr. B. C. Roy, a famous doctor and Chief Minister."],
  kamarajar: ["Kamarajar’s Birthday", "Remembering K. Kamaraj and his work for education.", "Former Chief Minister known for school midday meals. Lived 1903 to 1975."],
  kargil: ["Kargil Vijay Diwas", "Honouring the courage of our soldiers.", "Marks India’s victory in the Kargil War of 1999."],
  handloom: ["National Handloom Day", "Celebrating India’s weavers and their craft.", "Recalls the Swadeshi Movement, launched on this day in 1905."],
  space: ["National Space Day", "Remembering the day Chandrayaan-3 landed on the Moon.", "Chandrayaan-3 landed near the Moon’s south pole in 2023."],
  sports: ["National Sports Day", "Remembering Major Dhyan Chand on his birthday.", "Dhyan Chand won three Olympic golds in hockey. Lived 1905 to 1979."],
  teachers: ["Happy Teachers’ Day", "Remembering Dr. S. Radhakrishnan on his birthday. Thank you to everyone who teaches us.", "Dr. Radhakrishnan was a teacher and India’s second President. Lived 1888 to 1975."],
  engineers: ["Happy Engineers’ Day", "Remembering Sir M. Visvesvaraya and everyone who builds.", "Visvesvaraya was the engineer behind the Krishna Raja Sagara dam. Lived 1861 to 1962."],
  kalam: ["Dr. A.P.J. Abdul Kalam Jayanti", "Remembering a scientist and teacher who inspired millions.", "Aerospace scientist and 11th President of India. Lived 1931 to 2015."],
  unity: ["National Unity Day", "Remembering Sardar Vallabhbhai Patel on his birthday.", "Sardar Patel brought the princely states into India. Lived 1875 to 1950."],
  education: ["National Education Day", "Remembering Maulana Abul Kalam Azad on his birthday.", "Maulana Azad was India’s first education minister. Lived 1888 to 1958."],
  children: ["Happy Children’s Day", "Remembering Jawaharlal Nehru on his birthday. Here’s to curiosity at every age.", "Nehru was India’s first Prime Minister. Lived 1889 to 1964."],
  constitution: ["Constitution Day", "Celebrating the adoption of India’s Constitution.", "The Constitution was adopted on this day in 1949."],
  navy: ["Indian Navy Day", "Saluting those who protect our seas.", "Recalls the Navy’s attack on Karachi harbour in the 1971 war."],
  bharathiyar: ["Bharathiyar’s Birthday", "Remembering the poet Subramania Bharati.", "Poet, journalist and freedom fighter. Lived 1882 to 1921."],
  ncc: ["NCC Day", "Saluting the cadets of the National Cadet Corps. Unity and discipline.", "Marked every year on the fourth Sunday of November."],
  maths: ["National Mathematics Day", "Remembering Srinivasa Ramanujan on his birthday.", "Ramanujan was a self-taught mathematical genius. Lived 1887 to 1920."],

  // World days
  privacy: ["Data Privacy Day", "A good day to review who can see your data.", "Marks the 1981 signing of Convention 108, a data protection treaty."],
  saferinternet: ["Safer Internet Day", "Turn on MFA for one more account today.", "A yearly reminder to make the internet safer, above all for children."],
  women: ["Happy International Women’s Day", "Celebrating the achievements of women everywhere.", "A worldwide day for women’s rights and equality."],
  water: ["World Water Day", "Every drop counts.", "A United Nations day about fresh water for everyone."],
  backup: ["World Backup Day", "A backup only counts once you’ve tested the restore.", "Held the day before April Fools’ Day, so nobody is fooled by lost files."],
  health: ["World Health Day", "Wishing you good health.", "Marks the founding of the World Health Organization in 1948."],
  earth: ["Happy Earth Day", "Small changes add up.", "First held in 1970."],
  labour: ["Happy May Day", "Thank you to everyone whose work keeps things running.", "International Workers’ Day, also called Labour Day."],
  password: ["World Password Day", "Long, unique and kept in a password manager.", "Marked on the first Thursday of May."],
  mothers: ["Happy Mother’s Day", "Thank you to all mothers.", "Celebrated on the second Sunday of May."],
  environment: ["World Environment Day", "Let’s look after the place we share.", "Led by the United Nations Environment Programme since 1973."],
  fathers: ["Happy Father’s Day", "Thank you to all fathers.", "Celebrated on the third Sunday of June."],
  yoga: ["International Day of Yoga", "Take a slow, deep breath.", "First celebrated in 2015, after India proposed it at the United Nations."],
  friendship: ["Happy Friendship Day", "Here’s to the friends who show up.", "Celebrated in India on the first Sunday of August."],
  mentalhealth: ["World Mental Health Day", "Check in on a friend, and on yourself.", "A day to talk openly about mental health."],
  computersecurity: ["Computer Security Day", "Update, back up and lock your screen.", "A yearly reminder to protect your devices and data."],
  humanrights: ["Human Rights Day", "Dignity and respect for everyone.", "The Universal Declaration of Human Rights was adopted on this day in 1948."],
  }),
};

export type Key = keyof typeof wishes;
export const isKey = (value: unknown): value is Key => typeof value === "string" && Object.hasOwn(wishes, value);

/** Tamil Nadu holiday list. These win over the calendar, which follows the central government list. */
export const moving: Record<string, Key> = {
  "2027-01-14": "bhogi", "2027-01-15": "pongal", "2027-01-16": "thiruvalluvar", "2027-01-17": "kaanum", "2027-03-10": "eid", "2027-09-04": "vinayagar", "2027-10-08": "ayudha", "2027-10-28": "diwali",
};

/** Same date every year (MM-DD), shown first. */
export const fixed: Record<string, Key> = {
  "01-01": "newyear", "01-26": "republic", "04-14": "puthandu", "08-15": "independence", "10-02": "gandhi", "10-15": "kalam", "12-25": "christmas",
};

/** Same date every year (MM-DD), shown after festivals. */
export const observances: Record<string, Key> = {
  "01-12": "youth", "01-23": "netaji", "01-28": "privacy", "02-28": "science", "03-08": "women", "03-22": "water",
  "03-31": "backup", "04-07": "health", "04-22": "earth", "05-01": "labour", "05-11": "technology", "06-05": "environment",
  "06-21": "yoga", "07-01": "doctors", "07-15": "kamarajar", "07-26": "kargil", "08-07": "handloom", "08-23": "space",
  "08-29": "sports", "09-05": "teachers", "09-15": "engineers", "10-10": "mentalhealth", "10-31": "unity",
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
  { month: 11, nth: 4, weekday: 0, key: "ncc" },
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
  [/sankranti/i, "sankranti"],
  [/gov?bind singh/i, "gobindsingh"],
  [/ramadan start/i, "ramadan"],
  [/vasant panchami/i, "vasant"],
  [/ravidas/i, "ravidas"],
  [/dayanand/i, "dayanand"],
  [/gudi padwa/i, "gudipadwa"],
  [/cheti chand/i, "chetichand"],
  [/^vishu/i, "vishu"],
  [/vaisakhi/i, "vaisakhi"],
  [/bihu/i, "bihu"],
  [/muharram|ashura/i, "muharram"],
  [/rath yatra/i, "rathyatra"],
  [/parsi new year/i, "parsi"],
  [/milad/i, "milad"],
  [/navratri/i, "navratri"],
  [/durga puja|maha saptami|maha ashtami/i, "durga"],
  [/valmiki/i, "valmiki"],
  [/kara(ka|va) chaturthi|karwa/i, "karwa"],
  [/naraka chaturdas/i, "naraka"],
  [/govardhan/i, "govardhan"],
  [/bhai du?o?j/i, "bhaidooj"],
  [/chhat/i, "chhath"],
  [/tegh bahadur/i, "tegh"],
  [/hazarat ali|hazrat ali/i, "hazratali"],
  [/christmas eve/i, "christmaseve"],
];

/** Everything that falls on a date, most important first. `calendar` holds the keys from /api/today. */
export function wishesFor(date: string, calendar: unknown[] = []): Wish[] {
  const day = date.slice(5);
  // The Tamil Nadu list decides: the calendar may put the same festival on another day of that year
  const elsewhere = Object.keys(moving).filter((d) => d !== date && d.slice(0, 4) === date.slice(0, 4)).map((d) => moving[d]);
  const keys = [moving[date], fixed[day], ...calendar.filter((key) => isKey(key) && !elsewhere.includes(key)), weekdayGreeting(date), observances[day]];
  return [...new Set([...keys.filter(isKey).map((key) => wishes[key] as Wish), ...(days[day] ?? [])])];
}

/** The small label above each day */
export function kindOf(wish: Wish) {
  const [title] = wish;
  if (/remember|martyr|shaheed|mahaparinirvan|hiroshima|holocaust|horrors|anti-terrorism|police commemoration|good friday|muharram/i.test(title)) return "Remembrance";
  if ((Object.values(festivals) as Wish[]).includes(wish)) return "Festival";
  if (/birthday|jayanti/i.test(title)) return "Birthday";
  if (/^(happy )?(world|international|united nations|human rights|day (of|for|to|against))/i.test(title)) return "World day";
  if (/national|republic|independence|constitution|indian|raising|vijay|civil services|ncc|nss|nhrc|armed forces|infantry/i.test(title)) return "National day";
  return "Special day";
}
