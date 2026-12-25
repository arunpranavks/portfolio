import portfolio from "./portfolio.json";

const person = {
  firstName: "ARUNPRANAV",
  lastName: "KS",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "DevSecOps Engineer",
  employer: "Cytrusst Intelligence Private Limited",
  city: "Bengaluru, India",
  avatar: "/images/arunpranav-ks.jpg",
  email: "arunpranav0803@gmail.com",
  location: "Asia/Kolkata", // IANA time zone, used for the clock
  languages: ["English", "Tamil"], // optional: Leave the array empty if you don't want to display languages
};

// Opens the WhatsApp app if it is installed, or WhatsApp in the browser, with this message ready to send
const whatsapp = `https://wa.me/919080132099?text=${encodeURIComponent(
  "Hi Arunpranav, I came across your portfolio and would like to connect with you.",
)}`;

const contact = {
  display: true,
  title: "Let’s connect",
  description: "Have a role, a project or a DevSecOps question? Send me an email.",
  button: "Email me",
};

const social = [
  // Same links as https://about.me/arunpranavks
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/arunpranavks",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arunpranavks/",
  },
  {
    name: "X",
    icon: "x",
    link: "https://x.com/arunpranavks",
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/im__pranavvv/",
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@arunpranavks",
  },
  {
    name: "Medium",
    icon: "medium",
    link: "https://medium.com/@arunpranavks",
  },
  {
    name: "YouTube",
    icon: "youtube",
    link: "https://youtube.com/@arunpranavks",
  },
  {
    name: "Telegram",
    icon: "telegram",
    link: "https://t.me/arunpranavks",
  },
  {
    name: "Snapchat",
    icon: "snapchat",
    link: "https://www.snapchat.com/@arunpranavks",
  },
  {
    name: "Chess.com",
    icon: "chess",
    link: "https://www.chess.com/member/arunpranavks",
  },
  {
    name: "Linktree",
    icon: "linktree",
    link: "https://linktr.ee/arunpranavks",
  },
  {
    name: "About.me",
    icon: "person",
    link: "https://about.me/arunpranavks",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/arunpranav-ks-devsecops-engineer.jpg",
  label: "Home",
  title: `${person.name} | DevSecOps Engineer`,
  description: `Portfolio of ${person.name} (arunpranavks), a DevSecOps Engineer working on AWS security, CI/CD pipelines and Kubernetes. See projects, experience and blog posts.`,
  headline: <><span className="signature">ARUNPRANAV KS</span><br />I build secure AWS infrastructure and CI/CD pipelines.</>,
featured:{
  href:"",
  title:""
},
};

const about = {
  path: "/about",
  label: "About",
  title: `About ${person.name} | Experience, education and skills`,
  description: `${person.name} is a ${person.role} at ${person.employer}. Read about work in AWS security, CI/CD, access management and security monitoring.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  // For a booking page instead, set label to "Schedule a call" and link to its URL
  getInTouch: {
    display: false,
    label: "Get in touch",
    icon: "email",
    link: `mailto:${person.email}`,
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I’m a DevSecOps Engineer at Cytrusst Intelligence Private Limited in Bengaluru. I started in
        security operations and now work across AWS infrastructure, Kubernetes, CI/CD automation,
        cloud security, endpoint protection, enterprise deployments and production operations. I’m most interested in secure software delivery, AWS security
        architecture and API security.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
  {
    company: "Cytrusst Intelligence Private Limited",
    timeframe: "June 2025 - Present",
    role: "DevSecOps Engineer",
    achievements: portfolio.responsibilities.map((group) => (
      <><strong>{group.title}</strong><ul>{group.points.map((point) => <li key={point}>{point}</li>)}</ul></>
    )),
    images: [],
  },
  ...portfolio.experience.map(({ company, timeframe, role, points }) => ({
    company,
    timeframe,
    role,
    achievements: points.map((point) => <>{point}</>),
    images: [],
  })),
],
  },
  studies: {
  display: true, // Set to false to hide this section
  title: "Education",
  institutions: [
    {
      name: "Bannari Amman Institute of Technology, Erode",
      description: (
        <>
          <strong>B.E. Computer Science and Engineering</strong> (June 2020 – May 2024) | CGPA: 7.6
          <br />
          <br />
          Studied programming, computer networks, operating systems, databases, software engineering and
          web technologies, and built academic projects using Java, web technologies and databases. Took
          part in technical clubs, coding events, hackathons, technical workshops and cybersecurity
          seminars.
        </>
      ),
    },
    {
      name: "SKV Matric Higher Secondary School",
      description: (
        <>
          <strong>12th, Computer Science</strong> (June 2019 – March 2020) | 67.67%
          <br />
          <strong>10th</strong> (June 2017 – March 2018) | 74.2%
        </>
      ),
    },
  ],
},
  exploring: {
    display: true,
    title: "Exploring",
    items: portfolio.focus.map((title) => ({ title, description: "" })),
  },
  // Course badges, kept apart from the certifications below
  badges: {
    display: true,
    title: "Badges and Training",
    link: { href: "https://www.credly.com/users/arunpranavks", label: "View my badges on Credly" },
    items: [
      { title: "Ethical Hacker", description: "Cisco · 18 Aug 2025" },
      { title: "AWS Educate Introduction to Generative AI", description: "AWS · 27 Aug 2025" },
      { title: "AWS Educate Introduction to Cloud 101", description: "AWS · 30 Aug 2025" },
      { title: "AWS Educate Machine Learning Foundations", description: "AWS · 30 Aug 2025" },
    ],
  },
  certifications: {
    display: true,
    title: "Certifications",
    items: [
      {
        title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
        description: "Oracle · Issued September 2025 · Expires September 2027",
      },
      {
        title: "AWS Cloud Practitioner Essentials",
        description: "AWS Training Online · Issued August 2025",
      },
      {
        title: "Configure and Deploy AWS PrivateLink",
        description: "Simplilearn · Issued August 2025",
      },
      {
        title: "DevOps Engineer",
        description: "JSpiders · Issued December 2024",
      },
      {
        title: "AWS DevOps",
        description: "JSpiders · Issued December 2024",
      },
      {
        title: "Introduction to Generative AI",
        description: "SkillUp Online · Issued September 2025",
      },
      {
        title: "Introduction to Image Generation",
        description: "SkillUp Online · Issued September 2025",
      },
      {
        title: "Java Full-Stack Development",
        description: "JSpiders · Issued December 2024",
      },
    ],
  },
  technical: {
  display: true,
  title: "Technical Skills",
  skills: [
    {
      title: "Cloud (AWS)",
      tags: ["EC2", "VPC", "IAM", "ECR", "Route 53", "CloudFront", "Security Groups", "S3", "RDS", "EBS", "ELB", "Auto Scaling", "CloudTrail", "CloudWatch", "Lambda", "EventBridge"],
    },
    {
      title: "Containers",
      tags: ["Docker", "Docker Compose", "Docker Swarm"],
    },
    {
      title: "CI/CD and automation",
      tags: ["Jenkins", "Git", "GitHub", "Bitbucket", "Maven", "Ansible", "Terraform", "Shell scripting", "Cron"],
    },
    {
      title: "Security",
      tags: ["SentinelOne (EDR)", "ManageEngine Endpoint Central", "Data loss prevention", "Patch management", "Log monitoring (SIEM)", "Cloud posture (CSPM)", "Role-based access control", "MFA", "SBOM (SPDX, CycloneDX)", "Root cause analysis"],
    },
    {
      title: "Web servers and Linux",
      tags: ["Linux", "NGINX", "Envoy", "Apache", "Tomcat", "SSL/TLS"],
    },
    {
      title: "Development",
      tags: ["Java", "Servlets", "Hibernate", "JDBC", "SQL", "PostgreSQL", "HTML5", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Monitoring",
      tags: ["Prometheus", "Grafana", "Alertmanager", "Blackbox Exporter"],
    },
    {
      title: "Exploring",
      tags: ["Kubernetes", "Amazon EKS", "Argo CD"],
    },
    {
      title: "Workflow",
      tags: ["Jira"],
    },
  ],
},

};

const blog = {
  path: "/blog",
  label: "Blog",
  heading: "DevSecOps lessons from my career",
  title: `DevSecOps blog by ${person.name}`,
  description: `${person.name} writes about moving from college to DevSecOps and the everyday work of securing and running cloud systems.`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Work",
  heading: "Projects",
  title: `DevSecOps projects by ${person.name}`,
  description: `Projects by ${person.name}: a secure CI/CD pipeline, API monitoring with Prometheus and Grafana, and automated Java deployments.`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  heading: "Gallery",
  title: `Photo gallery | ${person.name}`,
  description: `Photos of ${person.name} at an awards event and outdoors, and of performances.`,
  // Default photos. Their order, names and visibility can be changed at /arena
  images: [
    // {
    //   src: "/images/gallery/horizontal-1.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    // {
    //   src: "/images/gallery/horizontal-2.jpg",
    //   alt: "image",
    //   orientation: "horizontal",
    // },
    {
      src: "/images/gallery/arunpranav-ks-award-on-stage.jpg",
      alt: "ARUNPRANAV KS receiving a trophy on stage at an awards event",
      caption: "Receiving an award on stage",
      width: 2048,
      height: 1366,
    },
    // {
    //   src: "/images/gallery/arunpranav-ks-portrait.jpg",
    //   alt: "image",
    //   orientation: "vertical",
    // },
    {
      src: "/images/gallery/arunpranav-ks-portrait.jpg",
      alt: "Portrait of ARUNPRANAV KS in a dark suit",
      caption: "Portrait",
      width: 1179,
      height: 2096,
    },
    {
      src: "/images/gallery/traditional-drummers-arunpranav-ks.jpg",
      alt: "Traditional drummers performing outdoors",
      caption: "Traditional drummers",
      width: 1179,
      height: 779,
    },
    {
      src: "/images/gallery/awards-event-group-photo-arunpranav-ks.jpg",
      alt: "Large group photo on stage at an awards event",
      caption: "Group photo at the awards event",
      width: 2048,
      height: 1004,
    },
    // {
    //   src: "/images/gallery/IMG_1265.JPG",
    //   alt: "image",
    //   orientation: "horizontal",
    // },

    // {
    //   src: "/images/gallery/IMG_1693.JPG",
    //   alt: "image",
    //   orientation: "horizontal",
    // },


    {
      src: "/images/gallery/arunpranav-ks-outdoors.jpg",
      alt: "ARUNPRANAV KS smiling outdoors with trees behind",
      caption: "Outdoors",
      width: 1500,
      height: 1998,
    },
    {
      src: "/images/gallery/led-dance-performance-arunpranav-ks.jpg",
      alt: "Three dancers in light-up costumes performing in the dark",
      caption: "LED dance performance",
      width: 2048,
      height: 1353,
    },


  ],
};

const play = {
  path: "/play",
  label: "Play",
  heading: "Play",
  title: `DevSecOps games and quiz | ${person.name}`,
  intro: "Three short DevSecOps games. No sign-up, and nothing you do here is stored.",
  description: `Play three short DevSecOps games by ${person.name}: spot a cloud misconfiguration, take a quiz and put a pipeline in order.`,
};

export { person, whatsapp, social, contact, home, about, blog, work, gallery, play };
