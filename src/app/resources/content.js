const person = {
  firstName: "Arunpranav",
  lastName: "KS",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "DevSecOps Engineer",
  employer: "Cytrusst Intelligence Private Limited",
  city: "Bengaluru, India",
  avatar: "/images/arunsuit.jpg",
  email: "arunpranav0803@gmail.com",
  location: "Asia/Kolkata", // IANA time zone, used for the clock
  languages: ["English", "Tamil"], // optional: Leave the array empty if you don't want to display languages
};

const contact = {
  display: true,
  title: "Let’s connect",
  description: "Have a role, a project or a DevSecOps question? Send me an email.",
  button: "Email me",
};

const social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/arunpranav0803/",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arunpranavks/",
  },
  {
    name: "X",
    icon: "x",
    link: "https://x.com/arunpranav0803",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  path: "/",
  image: "/images/arun.JPG",
  label: "Home",
  title: `${person.name} | DevSecOps Engineer`,
  description: `${person.name} is a DevSecOps Engineer in Bengaluru who works on AWS security, CI/CD pipelines and Docker deployments. See projects, experience and blog posts.`,
  headline: <><span className="signature">Arunpranav KS</span><br />I build secure AWS infrastructure and CI/CD pipelines.</>,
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
    display: true,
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
        security operations and now work on AWS infrastructure, CI/CD pipelines, access management
        and security monitoring. I’m most interested in secure software delivery, AWS security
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
    achievements: [
      <>
        <strong>AWS infrastructure and security:</strong> manage servers, VPC networking, IAM permissions
        and security groups, fix cloud security posture findings and review cloud costs.
      </>,
      <>
        <strong>CI/CD and containers:</strong> build and troubleshoot Jenkins pipelines and deploy
        applications with Docker.
      </>,
      <>
        <strong>Reverse proxies:</strong> set up and troubleshoot NGINX and Envoy, including routing and
        SSL/TLS.
      </>,
      <>
        <strong>Access management:</strong> centralize infrastructure access with role-based permissions
        and MFA.
      </>,
      <>
        <strong>Security operations:</strong> work on endpoint security, security monitoring and log
        analysis.
      </>,
      <>
        <strong>SBOMs and documentation:</strong> work with SPDX and CycloneDX software inventories, and
        write root cause analyses and technical documentation.
      </>,
    ],
    images: [],
  },
  {
    company: "Cytrusst Intelligence Private Limited",
    timeframe: "December 2024 - June 2025",
    role: "Security Analyst Intern",
    achievements: [
      <>Monitored security events and supported incident investigations.</>,
      <>Supported endpoint protection, hardening and security policies.</>,
      <>Assisted with vulnerability remediation and patch management.</>,
      <>Worked on Linux servers, NGINX reverse proxies and SSL/TLS configuration.</>,
    ],
    images: [],
  },
  {
    company: "National Small Industries Corporation Ltd (NSIC)",
    timeframe: "Nov 2022 - Dec 2022",
    role: "UI/UX Design Intern",
    achievements: [
      <>
      Designed user interfaces for enterprise projects using <strong>Figma</strong>, enhancing usability and accessibility.
    </>,
    <>
      Created interactive prototypes and wireframes in <strong>Figma</strong> to effectively communicate design concepts and workflows to stakeholders.
    </>,
    <>
      Collaborated with cross-functional teams by sharing design files and gathering feedback directly within <strong>Figma</strong>, accelerating the design iteration process.
    </>,
    <>
      Implemented design systems and reusable components in <strong>Figma</strong> to maintain consistency across multiple projects.
    </>,
    ],
    images: [], // Optional: Add Figma project mockups
  },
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
          <strong>B.E. Computer Science and Engineering</strong> (2020 – 2024)  
          | CGPA: 7.6 
        </>
      ),
    },
    {
  name: "JSpiders Software Training Institute, Bangalore",
  description: (
    <>
    <br/>
      <strong>DevSecOps Engineer</strong> (Aug 2024 – Nov 2024) <br/> <br/>
      Gained practical knowledge in securing and automating AWS infrastructure with hands-on experience in Linux, Git/GitHub, Maven, Jenkins, Docker, Ansible, Terraform, and Kubernetes. Built secure CI/CD pipelines and managed server automation and container orchestration.  
      <br /><br />
      <strong>Java Full-Stack Developer</strong> (Jun 2024 – Nov 2024) <br/> <br/> 
      Acquired full-stack development skills with a strong foundation in HTML5, CSS, Bootstrap, Tailwind CSS, JavaScript, React.js, Core and Advanced Java, JDBC, Servlets, Hibernate, and SQL. Built responsive web applications and integrated backend logic with secure data handling.
    </>
  ),
}


  ],
},
  exploring: {
    display: true,
    title: "Exploring",
    items: [
      {
        title: "Kubernetes and Amazon EKS",
        description: "Learning about persistent storage, autoscaling and ingress.",
      },
      {
        title: "ITSM platforms",
        description: "Evaluating how they handle incident, change and problem management.",
      },
      {
        title: "GRC and DPDP",
        description:
          "Exposure to governance, compliance and data protection products through their infrastructure.",
      },
    ],
  },
  certifications: {
    display: true,
    title: "Certifications",
    items: [
      {
        title: "Oracle Cloud Infrastructure Foundations Associate",
        description: "Issued September 2025, valid through September 2027",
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
      tags: ["EDR", "Data loss prevention", "Patch management", "Log monitoring (SIEM)", "Cloud posture (CSPM)", "Role-based access control", "MFA", "SBOM (SPDX, CycloneDX)", "Root cause analysis"],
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
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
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
      src: "/images/gallery/1755711924796.jpg",
      alt: "Arunpranav KS receiving a trophy on stage at an awards event",
      caption: "Receiving an award on stage",
      orientation: "horizontal",
    },
    // {
    //   src: "/images/gallery/full.JPG",
    //   alt: "image",
    //   orientation: "vertical",
    // },
    {
      src: "/images/gallery/full.JPG",
      alt: "Portrait of Arunpranav KS in a dark suit",
      caption: "Portrait",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/1755711886703.jpg",
      alt: "Traditional drummers performing outdoors",
      caption: "Traditional drummers",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/1755711922135.jpg",
      alt: "Large group photo on stage at an awards event",
      caption: "Group photo at the awards event",
      orientation: "horizontal",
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
      src: "/images/gallery/IMG_1723.JPG",
      alt: "Arunpranav KS smiling outdoors with trees behind",
      caption: "Outdoors",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/1755711905843.jpg",
      alt: "Three dancers in light-up costumes performing in the dark",
      caption: "LED dance performance",
      orientation: "horizontal",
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

export { person, social, contact, home, about, blog, work, gallery, play };
