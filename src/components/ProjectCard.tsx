"use client";

import Image from "next/image";
import Link from "next/link";
import { PiArrowRightBold, PiArrowUpRightBold, PiCloudCheckFill, PiGitBranchBold, PiPulseBold, PiRocketLaunchFill, PiShieldCheckFill, PiStackFill } from "react-icons/pi";
import { AvatarGroup, Carousel } from "@/once-ui/components";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  href: string;
  /** Position in the list, which picks the icon */
  index: number;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  linkLabel?: string;
}

const icons = [
  PiPulseBold,
  PiShieldCheckFill,
  PiGitBranchBold,
  PiCloudCheckFill,
  PiStackFill,
  PiRocketLaunchFill,
];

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
  const Icon = icons[index % icons.length];
  return (
    <article className={`${styles.card} vivid vivid-reveal`}>
      <div className={styles.media}>
        {images.length > 1 ? (
          <Carousel
            revealedByDefault
            sizes="(max-width: 768px) 100vw, 480px"
            images={images.map((image) => ({ src: image, alt: title }))}
          />
        ) : (
          images[0] && <Image src={images[0]} alt="" width={1600} height={900} sizes="(max-width: 768px) 100vw, 480px" />
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <span className="vivid-tile" aria-hidden="true"><Icon /></span>
          {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
        </div>
        <h2>{title}</h2>
        {description?.trim() && <p>{description}</p>}
        <div className={styles.links}>
          {content?.trim() && <Link className="vivid-pill to-white" href={href} aria-label={`Read case study: ${title}`}>Read case study <PiArrowRightBold aria-hidden="true" /></Link>}
          {link && <Link className="vivid-pill to-white" href={link}>{linkLabel} {link.startsWith("/") ? <PiArrowRightBold aria-hidden="true" /> : <PiArrowUpRightBold aria-hidden="true" />}</Link>}
        </div>
      </div>
    </article>
  );
};
