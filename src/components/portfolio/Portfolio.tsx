import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { PiBriefcaseFill, PiChartLineUpFill, PiCloudFill, PiCodeBold, PiGitBranchBold, PiHardDrivesFill, PiPulseBold, PiRocketLaunchFill, PiShieldCheckFill, PiSirenFill, PiStackFill } from "react-icons/pi";
import { person, whatsapp } from "@/app/resources/content";
import { FaWhatsapp } from "react-icons/fa6";
import data from "@/app/resources/portfolio.json";
import { HeroScene } from "./HeroScene";
import { Skills, StackLogos } from "./Skills";
import s from "./Portfolio.module.scss";

/** Colour and background icon of each project, in order */
const looks = [["violet", PiPulseBold], ["teal", PiCloudFill], ["rose", PiGitBranchBold], ["blue", PiSirenFill], ["orange", PiChartLineUpFill], ["pink", PiStackFill]] as const;

export function ProjectCollection() {
  return <div className={s.projects}>{data.projects.map((project, i) => { const [tone, Art] = looks[i % looks.length]; return <article key={project.number} data-tone={tone} className={`${s.project} vivid vivid-lift vivid-reveal`}>
    <Art className="vivid-art" aria-hidden="true" />
    <StackLogos stack={project.stack} />
    <h3>{project.title}</h3>
    {i === 0 && <p>A centralized platform concept for development and production API environments. Traffic protection and rate-limiting integrations are planned.</p>}
    <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
    <div className={s.tags}>{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
  </article>; })}</div>;
}
export default function Portfolio() {
  return <main className={s.portfolio}>
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.heroCopy}><div className={s.eyebrow}><span /> DEVSECOPS ENGINEER · BENGALURU, INDIA</div>
        <p className={s.name}><span className="signature">ARUNPRANAV KS</span></p>
        <h1 id="hero-title">Engineering the cloud.<br /><span>Securing what’s next.</span></h1>
        <p className={s.intro}>Secure infrastructure. Seamless delivery. Built for the real world.</p>
        <p className={s.description}>I bring cloud engineering, automation, and security together to build reliable systems at Cytrusst Intelligence.</p>
        <div className={s.actions}><Link className={s.primary} href="#work">Explore my work <FiArrowUpRight /></Link><Link className={s.secondary} href="/about">Meet Arun <FiArrowRight /></Link></div>
      </div>
      <HeroScene />
    </section>
    <section className={s.section} id="expertise"><div className={s.sectionHeading}><div><p className={s.eyebrow}>THE TOOLKIT</p><h2>Powerful tools.<br /><span>Purposeful engineering.</span></h2></div><p>From the first commit to production.<br />A connected stack for secure, scalable systems.</p></div><Skills compact /><details className={s.stackDetails}><summary>Explore the complete technology stack <span>+</span></summary><Skills /></details></section>
    <section className={s.section} id="work"><div className={s.sectionHeading}><div><p className={s.eyebrow}>SELECTED WORK & ENGINEERING</p><h2>Complex systems.<br /><span>Considered solutions.</span></h2></div><Link className={s.textLink} href="/work">More case studies <FiArrowUpRight /></Link></div><ProjectCollection /></section>
    <section className={`${s.section} ${s.architecture}`}><p className={s.eyebrow}>THE ENGINEERING APPROACH</p><h2>Security isn’t a step.<br /><span>It’s part of the system.</span></h2><p>A secure, automated, and observable delivery workflow, from source control to incident response.</p><div className={s.flow}>{([
      ["violet", PiCodeBold, "01", "Source & build", "GitHub / Bitbucket → Jenkins", "CI/CD pipeline automation"],
      ["rose", PiShieldCheckFill, "02", "Verify & protect", "Snyk · Trivy · SonarQube", "Scan code & dependencies → Docker build → Amazon ECR"],
      ["blue", PiRocketLaunchFill, "03", "Deploy & orchestrate", "Argo CD / GitOps → Kubernetes", "Amazon EKS workloads"],
      ["teal", PiPulseBold, "04", "Observe & respond", "Prometheus → Grafana", "SIEM · CloudWatch → Alerting & remediation"],
    ] as const).map(([tone,Icon,n,title,tools,detail]) => <div key={n} data-tone={tone} className="vivid vivid-lift vivid-reveal"><Icon className="vivid-art" aria-hidden="true" /><div className={s.flowTop}><span className="vivid-tile" aria-hidden="true"><Icon /></span><span className="vivid-pill">{n}</span></div><h3>{title}</h3><p>{tools}</p><small>{detail}</small></div>)}</div></section>
    <section className={`${s.section} ${s.about}`}><div className={`${s.portrait} vivid-reveal`}><Image src={person.avatar} alt="ARUNPRANAV KS" width={480} height={560} /><div><span>ARUNPRANAV KS</span><small>DEVSECOPS ENGINEER</small></div></div><div><p className={s.eyebrow}>BEHIND THE INFRASTRUCTURE</p><h2>Built on curiosity.<br /><span>Grounded in practice.</span></h2><p>I’m a DevSecOps Engineer at Cytrusst Intelligence, working across AWS, Linux, Kubernetes, cloud security, endpoint protection, and production operations.</p><div className={s.career}><div data-tone="violet" className="vivid vivid-lift vivid-reveal"><PiBriefcaseFill className="vivid-art" aria-hidden="true" /><span>JUN 2025 — PRESENT</span><h3>DevSecOps Engineer</h3><p>Cytrusst Intelligence · Bengaluru</p></div><div data-tone="teal" className="vivid vivid-lift vivid-reveal"><PiShieldCheckFill className="vivid-art" aria-hidden="true" /><span>DEC 2024 — JUN 2025</span><h3>Security Analyst</h3><p>Cytrusst Intelligence · Bengaluru</p></div></div><Link className={s.textLink} href="/about">Experience, education & certifications <FiArrowUpRight /></Link></div></section>
    <section className={s.section}><div className={s.sectionHeading}><div><p className={s.eyebrow}>ENTERPRISE EXPERIENCE</p><h2>Real environments.<br /><span>Real responsibility.</span></h2></div><p>Client infrastructure supported through<br />my work at Cytrusst Intelligence.</p></div><div className={s.clientGroups}><div data-tone="orange" className="vivid vivid-lift vivid-reveal"><PiHardDrivesFill className="vivid-art" aria-hidden="true" /><span className="vivid-tile" aria-hidden="true"><PiHardDrivesFill /></span><h3>On-premises deployments</h3><p>Deployment and infrastructure support for enterprise clients.</p></div><div data-tone="blue" className="vivid vivid-lift vivid-reveal"><PiCloudFill className="vivid-art" aria-hidden="true" /><span className="vivid-tile" aria-hidden="true"><PiCloudFill /></span><h3>AWS SaaS operations</h3><p>Cloud infrastructure and operations for enterprise clients.</p></div></div></section>
    <section className={`${s.contact} vivid-hero vivid-reveal`}><p className={s.eyebrow}>LET’S BUILD WHAT’S NEXT</p><h2>Secure. Scalable.<br /><span>Something exceptional.</span></h2><p>Have a project, an opportunity, or a cloud challenge in mind?</p><div className={s.actions}><a className={s.primary} href={whatsapp} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" size={20} color="#25D366" /> WhatsApp me</a><a className={s.secondary} href="https://www.linkedin.com/in/arunpranavks/">LinkedIn <FiArrowUpRight /></a><a className={s.secondary} href="https://github.com/arunpranavks">GitHub <FiArrowUpRight /></a></div></section>
  </main>;
}
