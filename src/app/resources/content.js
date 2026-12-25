const person = {
  firstName: "Arunpranav",
  lastName: "KS",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "DevSecOps | Security Analyst",
  avatar: "/images/arunsuit.jpg",
  email: "arunpranav0803@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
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
    link: "https://www.linkedin.com/in/arunpranav-ks",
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
  description: `${person.name} is a DevSecOps engineer working on AWS security, Kubernetes and CI/CD. Projects, experience and blog.`,
  headline: <><span className="signature">Arunpranav KS</span><br />I build secure AWS infrastructure and CI/CD pipelines.</>,
featured:{
  href:"",
  title:""
},
};

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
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
        I’m a DevSecOps engineer who secures and automates AWS infrastructure with Docker,
        Kubernetes (EKS) and CI/CD pipelines. I also handle endpoint security, incident root cause
        analysis and cloud security posture findings.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
  {
    company: "CYTRUSST INTELLIGENCE PRIVATE LTD",
    timeframe: "Dec 2024 - Present",
    role: "Security Analyst & DevSecOps",
    achievements: [
      <>
        <strong>Secure AWS infrastructure:</strong> designed and deployed Linux servers in hardened VPCs
        with strict security groups and CloudTrail audit logging.
      </>,
      <>
        <strong>Kubernetes in production:</strong> ran workloads on Amazon EKS with persistent storage and
        autoscaling, and used ArgoCD for GitOps deployments.
      </>,
      <>
        <strong>CI/CD:</strong> built and maintained Jenkins pipelines that automate build, test and
        deployment, and managed repositories and pull requests.
      </>,
      <>
        <strong>Cloud security posture:</strong> led the identification and remediation of CSPM findings
        in the AWS environment.
      </>,
      <>
        <strong>Detection and response:</strong> managed endpoint protection and central log monitoring,
        and carried out root cause analysis of security incidents.
      </>,
      <>
        <strong>Secure web delivery:</strong> configured NGINX as a reverse proxy and load balancer, and
        managed its SSL/TLS certificates.
      </>,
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
          <strong>B.E. Computer Science & Engineering</strong> (2020 – 2024)  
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
  technical: {
  display: true,
  title: "Technical Skills",
  skills: [
    {
      title: "Cloud (AWS)",
      tags: ["EC2", "VPC", "IAM", "Security Groups", "S3", "RDS", "EBS", "ELB", "Auto Scaling", "CloudTrail", "CloudWatch", "Lambda", "EventBridge"],
    },
    {
      title: "Containers",
      tags: ["Docker", "Docker Compose", "Docker Swarm", "Kubernetes", "Amazon EKS", "ArgoCD"],
    },
    {
      title: "CI/CD and automation",
      tags: ["Jenkins", "Git", "GitHub", "Bitbucket", "Maven", "Ansible", "Terraform", "Shell scripting", "Cron"],
    },
    {
      title: "Security",
      tags: ["EDR", "Data loss prevention", "Patch management", "Log monitoring (SIEM)", "Cloud posture (CSPM)", "Root cause analysis"],
    },
    {
      title: "Web servers and Linux",
      tags: ["Linux", "NGINX", "Apache", "Tomcat", "SSL/TLS"],
    },
    {
      title: "Development",
      tags: ["Java", "Servlets", "Hibernate", "JDBC", "SQL", "PostgreSQL", "HTML5", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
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
  title: "DevSecOps lessons from my career",
  description: `Posts by ${person.name} about learning and working in DevSecOps`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work = {
  path: "/work",
  label: "Work",
  heading: "Projects",
  title: `Projects – ${person.name}`,
  description: `DevSecOps and monitoring projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery = {
  path: "/gallery",
  label: "Gallery",
  heading: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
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
  title: `DevSecOps games – ${person.name}`,
  description: "Three short DevSecOps games. No sign-up, and nothing you do here is stored.",
};

export { person, social, contact, home, about, blog, work, gallery, play };
