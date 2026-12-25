import { getPosts } from "@/app/utils/utils";
import { ProjectCard } from "@/components";
import data from "@/app/resources/portfolio.json";
import styles from "./Projects.module.scss";

interface ProjectsProps {
  range?: [number, number?];
}

export function Projects({ range }: ProjectsProps) {
  // The featured projects above this list already link to their case studies
  const featured = data.projects.map((project) => project.caseStudy);
  const allProjects = getPosts(["src", "app", "work", "projects"]).filter((post) => !featured.includes(post.slug));

  const sortedProjects = allProjects.sort((a, b) => {
    // Case studies come before cards that only link elsewhere
    const caseStudyFirst = Number(!!b.content.trim()) - Number(!!a.content.trim());
    if (caseStudyFirst) return caseStudyFirst;
    // Undated projects go last
    return (Date.parse(b.metadata.publishedAt) || 0) - (Date.parse(a.metadata.publishedAt) || 0);
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <div className={styles.grid}>
      {displayedProjects.map((post, index) => (
        <ProjectCard
          index={index}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
          linkLabel={post.metadata.linkLabel}
        />
      ))}
    </div>
  );
}
