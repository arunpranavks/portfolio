import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { SiLinux, SiUbuntu, SiGnubash, SiDocker, SiKubernetes, SiJenkins, SiTerraform, SiAnsible, SiGit, SiGithub, SiArgo, SiBitbucket, SiNginx, SiEnvoyproxy, SiSnyk, SiTrivy, SiSonarqube, SiPrometheus, SiGrafana, SiPython, SiSpring, SiDjango, SiReact, SiPostgresql, SiMysql, SiHtml5, SiCss3, SiAmazonec2, SiAmazoneks, SiClickhouse } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { AwsLogo } from "./AwsLogo";
import { EndpointCentralLogo, SentinelOneLogo } from "./SecurityLogos";
import styles from "./Portfolio.module.scss";

export const brands: Record<string, [IconType, string]> = {
  AWS: [AwsLogo, "#FF9900"], "AWS EC2": [SiAmazonec2, "#FF9900"], EKS: [SiAmazoneks, "#FF9900"], Linux: [SiLinux, "#D9A400"], Ubuntu: [SiUbuntu, "#E95420"], Bash: [SiGnubash, "#4EAA25"],
  Docker: [SiDocker, "#2496ED"], Kubernetes: [SiKubernetes, "#326CE5"], Jenkins: [SiJenkins, "#D24939"], Terraform: [SiTerraform, "#844FBA"], Ansible: [SiAnsible, "#EE0000"], Git: [SiGit, "#F05032"], GitHub: [SiGithub, "#181717"], "Argo CD": [SiArgo, "#EF7B4D"], Bitbucket: [SiBitbucket, "#0052CC"], NGINX: [SiNginx, "#009639"], Envoy: [SiEnvoyproxy, "#AC6199"], Snyk: [SiSnyk, "#4C4A73"], Trivy: [SiTrivy, "#1904DA"], SonarQube: [SiSonarqube, "#4E9BCD"], SentinelOne: [SentinelOneLogo, "#6B0AEA"], "ManageEngine Endpoint Central": [EndpointCentralLogo, "#0A7BC4"], ClickStack: [SiClickhouse, "#F2C200"], Prometheus: [SiPrometheus, "#E6522C"], Grafana: [SiGrafana, "#F46800"], Python: [SiPython, "#3776AB"], Java: [FaJava, "#E76F00"], Spring: [SiSpring, "#6DB33F"], Django: [SiDjango, "#092E20"], React: [SiReact, "#61DAFB"], PostgreSQL: [SiPostgresql, "#4169E1"], MySQL: [SiMysql, "#4479A1"], HTML: [SiHtml5, "#E34F26"], CSS: [SiCss3, "#1572B6"],
};
export const skillGroups = [
  { title: "Cloud & infrastructure", tone: "blue", names: ["AWS", "Linux", "Ubuntu", "Bash"], detail: "EC2 · EKS · ECR · IAM · S3 · RDS · VPC · CloudWatch · CloudTrail · CloudFront · Route 53 · SNS · Lambda · SES" },
  { title: "Delivery & automation", tone: "violet", names: ["Docker", "Kubernetes", "Jenkins", "Terraform", "Ansible", "Git", "GitHub", "Argo CD", "Bitbucket", "NGINX", "Envoy"], detail: "CI/CD · GitOps · Docker Compose · kubeadm · Reverse proxies · TLS / SSL" },
  { title: "Security & protection", tone: "rose", names: ["SentinelOne", "ManageEngine Endpoint Central", "Snyk", "Trivy", "SonarQube"], detail: "SIEM · EDR · Endpoint management · CSPM · DLP · Vulnerability remediation · Incident response" },
  { title: "Monitoring & observability", tone: "orange", names: ["Prometheus", "Grafana"], detail: "Alertmanager · Blackbox Exporter · CloudWatch · SIEM · Service availability · Performance monitoring" },
  { title: "Development & databases", tone: "teal", names: ["Python", "Bash", "Java", "Spring", "Django", "React", "PostgreSQL", "MySQL", "HTML", "CSS"], detail: "Application infrastructure · Database operations · API observability" },
];
/** Tools without a logo of their own use the logo of the product they belong to */
const family: Record<string, string> = { "AWS CloudTrail": "AWS", "Docker Compose": "Docker", "ClickStack ecosystem": "ClickStack", Alertmanager: "Prometheus", "Blackbox Exporter": "Prometheus" };
/** Logo of every tool in a project, in its official colours */
export function StackLogos({ stack }: { stack: string[] }) {
  const names = stack.map((name) => family[name] ?? name).filter((name, i, all) => brands[name] && all.indexOf(name) === i);
  return <div className={styles.stackLogos} aria-hidden="true">{names.map((name) => {
    const [Icon, color] = brands[name];
    return <span key={name} style={{ "--icon-color": color } as CSSProperties}><Icon /></span>;
  })}</div>;
}
export function SkillIcon({ name }: { name: string }) {
  const [Icon, color] = brands[name] || brands.AWS;
  return <span className={styles.skill}><span className={styles.skillIcon} style={{ "--icon-color": color } as CSSProperties}><Icon aria-hidden="true" /></span><span>{name}</span></span>;
}
export function Skills({ compact = false }: { compact?: boolean }) {
  if (compact) return <div className={`${styles.dock} vivid-hero vivid-reveal`}>{["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Argo CD", "Prometheus", "Grafana"].map(name => <SkillIcon key={name} name={name} />)}</div>;
  return <div className={styles.skillGroups}>{skillGroups.map(group => <div className={`${styles.skillGroup} vivid vivid-reveal`} data-tone={group.tone} key={group.title}><h3>{group.title}</h3><div className={styles.skillRow}>{group.names.map(name => <SkillIcon key={name} name={name} />)}</div><p>{group.detail}</p></div>)}</div>;
}
