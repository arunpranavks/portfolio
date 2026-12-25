"use client";

import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { FaWhatsapp } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import styles from "@/components/Header.module.scss";

import { routes, display } from "@/app/resources";
import { whatsapp, about, blog, work, gallery, play } from "@/app/resources/content";
import { ThemeToggle } from "./ThemeToggle";
import { Icon } from "@/once-ui/components";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

export const Header = () => {
  const pathname = usePathname() ?? "";
  const items: [keyof typeof routes, string, string][] = [["/", "Home", "home"], ["/about", about.label, "person"], ["/work", work.label, "grid"], ["/blog", blog.label, "book"], ["/gallery", gallery.label, "gallery"], ["/play", play.label, "play"]];
  return <header className={styles.header}>
    <a className={styles.skip} href="#main-content">Skip to content</a>
    <div className={styles.inner}>
      <Link href="/" className={styles.brand} aria-label="ARUNPRANAV KS home"><BrandMark /><span>ARUNPRANAV <b>KS</b></span></Link>
      <nav className={styles.nav} aria-label="Main navigation">{items.filter(([href]) => routes[href]).map(([href,label,icon]) => <Link key={href} href={href} className={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? styles.active : ""} aria-current={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined}><span className={styles.navIcon} aria-hidden="true"><Icon name={icon} size="s" /></span><span className={styles.navLabel}>{label}</span></Link>)}</nav>
      <div className={styles.utilities}>{display.themeSwitcher && <ThemeToggle />}<a className={styles.contact} href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp" title="Message me on WhatsApp"><FaWhatsapp aria-hidden="true" /></a></div>
    </div>
  </header>;
};
