"use client";

import Link from "next/link";
import { PiArrowRightBold, PiArrowUpRightBold, PiCloudCheckFill, PiGitBranchBold, PiPulseBold, PiRocketLaunchFill, PiShieldCheckFill, PiStackFill } from "react-icons/pi";
import { AvatarGroup, Carousel } from "@/once-ui/components";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  /** Position in the list, which picks the colour and icon */
  index: number;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  linkLabel?: string;
}

const looks = [
  ["blue", PiPulseBold],
  ["violet", PiShieldCheckFill],
  ["rose", PiGitBranchBold],
  ["teal", PiCloudCheckFill],
  ["orange", PiStackFill],
  ["pink", PiRocketLaunchFill],
] as const;

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  index,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  linkLabel = "View project",
}) => {
  const [tone, Icon] = looks[index % looks.length];
  return (
    <article data-tone={tone} data-wide={images.length > 0} className={`${styles.card} vivid vivid-reveal`}>
      <Icon className="vivid-art" aria-hidden="true" />
      {images.length > 0 && (
        <div className={styles.media}>
          <Carousel
            revealedByDefault
            sizes="(max-width: 960px) 100vw, 480px"
            images={images.map((image) => ({ src: image, alt: title }))}
          />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.top}>
          <span className="vivid-tile" aria-hidden="true"><Icon /></span>
          {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
        </div>
        <h2>{title}</h2>
        {description?.trim() && <p>{description}</p>}
        <div className={styles.links}>
          {content?.trim() && <Link className="vivid-pill" href={href} aria-label={`Read case study: ${title}`}>Read case study <PiArrowRightBold aria-hidden="true" /></Link>}
          {link && <Link className="vivid-pill" href={link}>{linkLabel} {link.startsWith("/") ? <PiArrowRightBold aria-hidden="true" /> : <PiArrowUpRightBold aria-hidden="true" />}</Link>}
        </div>
      </div>
    </article>
  );
};
