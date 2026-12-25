import { wishes, type Key, type Wish } from "./festivals";

// Original drawings in public/images/mail, chosen by festival. Used by the daily email and the popup
const pictures: Record<string, Key[]> = {
  tree: ["christmas", "christmaseve"],
  fireworks: ["newyear"],
  pot: ["pongal", "bhogi", "kaanum", "sankranti", "puthandu", "ugadi", "gudipadwa", "vishu", "vaisakhi", "bihu"],
  pookalam: ["onam"],
  moon: ["eid", "bakrid", "ramadan", "milad", "hazratali"],
  lamp: ["diwali", "naraka", "govardhan", "bhaidooj", "karwa", "chhath", "navratri", "durga", "rathyatra", "gurunanak", "gobindsingh", "ravidas", "dayanand", "chetichand", "parsi"],
  colours: ["holi"],
  rakhi: ["rakhi"],
  feather: ["janmashtami"],
  trident: ["shivaratri"],
  modak: ["vinayagar"],
  bow: ["ramnavami", "dussehra"],
  lotus: ["buddha", "mahavir", "yoga"],
  cross: ["goodfriday"],
  wheel: ["republic", "independence", "constitution", "unity", "gandhi", "netaji", "kargil", "navy", "ncc"],
  book: ["thiruvalluvar", "vasant", "valmiki", "bharathiyar", "teachers", "education", "youth", "kalam", "kamarajar", "maths"],
  gear: ["ayudha", "engineers", "technology", "science", "handloom", "labour"],
  lock: ["privacy", "saferinternet", "backup", "password", "computersecurity"],
  plant: ["earth", "environment", "water"],
  heart: ["mothers", "fathers", "women", "friendship", "doctors", "health", "mentalhealth", "humanrights"],
};
/** Quote-only days share one picture. Special days without their own drawing get the star */
export const pictureFor = (wish?: Wish) =>
  wish ? Object.keys(pictures).find((name) => pictures[name].some((key) => wishes[key] === wish)) ?? "star" : "quote";
