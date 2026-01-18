import {
  nitk, 
  cluboard,
  cash_flow,
  gdsc,
  iris,
  ecell,
  genesis,
  portfolio,
  publiclab,
  zulip,
  cdc,
  chargeswap,
  placeicon,
  recruitment,
  huntly,
  oracle,
  comicify_ai,
  greentrust,
  averlon,
  devfolio,
  pba,
  ethglobal,
  polkadot,
  lightspeed,
  dennisivy,
  manipal,
  icon,
  ethforall,
  dav,
  indra,
  qviq,
  itsqviq,
  hg,
  quasar,
  internlay,
  cc,
  urbanHive,
  vibeCast,
  skyConnect,
  codeHub,
  dsa,
  imo,
  project,
  rarelabs,
  adi
} from "../assets";

import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillMail,
  AiOutlineTwitter,
  AiFillHtml5,
  AiOutlineGitlab,
} from "react-icons/ai";

import {
  SiDjango,
  SiJavascript,
  SiBootstrap,
  SiReact,
  SiTailwindcss,
  SiGraphql,
  SiPython,
  SiCplusplus,
  SiC,
  SiRubyonrails,
  SiJquery,
  SiVisualstudiocode,
  SiPostman,
  SiGit,
  SiMysql,
  SiSolidity,
  SiNetlify,
  SiChartdotjs,
  SiVite,
  SiArduino,
  SiWeb3Dotjs,
  SiIpfs,
  SiDotnet,
  SiTwilio,
  SiFlutter,
  SiReplit,
  SiFlask,
  SiFigma,
  SiGooglemaps,
  SiOpenai,
  SiGooglecloud,
  SiNextdotjs,
  SiMicrosoftazure,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiAmazonaws,
  SiMongodb,
  SiFirebase,
  SiJest,
  SiStripe,
  SiRabbitmq,
  SiAxios,
  SiJsonwebtokens,
  SiLivechat,
  SiVimeolivestream,
  SiLivejournal,
  SiLivewire,
  SiCelery,
  SiPrisma,
} from "react-icons/si";

import { FaHardHat, FaRust } from "react-icons/fa";

import { IoIosNotificationsOutline } from "react-icons/io";

import { FaGolang } from "react-icons/fa6";

import {
  DiCss3,
  DiFirebase,
  DiJava,
  DiMsqlServer,
  DiRuby,
} from "react-icons/di";

export const resumeLink =
  "https://drive.google.com/file/d/1Zh3SpwMbyOVHokkuQr71HNwBS7RhNrbL/view";
export const repoLink = "https://github.com/adi-rajput/personal-portfolio";

export const callToAction =
  "https://linkedin.com/in/adi-rajput";

export const navLinks = [
  {
    id: "skills",
    title: "Skills & Experience",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "projects",
    title: "Projects",
  },
  // {
  //   id: "openSource",
  //   title: "Open Source",
  // },
  {
    id: "extraCurricular",
    title: "Extra Curricular",
  },
  {
    id: "contactMe",
    title: "Contact Me",
  },
];

export const educationList = [
  {
    id: "education-1",
    icon: nitk,
    title: "Indian Institute of Information Technology, Ranchi",
    degree: "Bachelor of Technology",
    duration: "November 2022 - Present",
    content1:
      "Computer Science and Engineering (Spec. in Data Science and Artificial Intelligence)",
    content2: "CGPA: 8.94",
  },
];

export const achievements = [
  {
    id: "a-1",
    icon: cc,
    event: "LeetCode | Top 10%",
    position: "Peak Rating: 1790",
    content1: "Solved 500+ questions across LeetCode, CodeChef, and Codeforces.",
    content2: "Ranked in the top 10% globally among LeetCode participants.",
  },
  {
    id: "a-2",
    icon: dsa,
    event: "Codeforces Round 1072",
    position: "Global Rank: 1365",
    content1: "Competing against 44,000+ participants globally.",
    content2: "Peak rating of 1291 on Codeforces.",
  },
  {
    id: "a-3",
    icon: cc,
    event: "CodeChef Starters 220",
    position: "Global Rank: 246",
    content1: "Ranked 246th among 15,000+ participants.",
    content2: "Peak rating of 1560 on CodeChef.",
  },
];

export const skills = [
  {
    title: "Programming Languages",
    items: [
      {
        id: "pl-1",
        icon: SiJavascript,
        name: "JavaScript",
      },
      {
        id: "pl-2",
        icon: SiTypescript,
        name: "TypeScript",
      },
      {
        id: "pl-3",
        icon: SiCplusplus,
        name: "C++",
      },
      {
        id: "pl-4",
        icon: AiFillHtml5,
        name: "HTML",
      },
      {
        id: "pl-5",
        icon: DiCss3,
        name: "CSS",
      },
    ],
  },
  {
    title: "Frameworks/Libraries",
    items: [
      {
        id: "f-1",
        icon: SiReact,
        name: "ReactJS",
      },
      {
        id: "f-2",
        icon: SiNextdotjs,
        name: "Next js",
      },
      {
        id: "f-3",
        icon: SiNodedotjs,
        name: "Node js",
      },
      {
        id: "f-4",
        icon: SiExpress,
        name: "Express js",
      },
      {
        id: "f-5",
        icon: SiTailwindcss,
        name: "Tailwind CSS",
      },
    ],
  },
  {
    title: "Tools & Databases",
    items: [
      {
        id: "t-1",
        icon: SiMongodb,
        name: "MongoDB",
      },
      {
        id: "t-2",
        icon: SiMysql,
        name: "MySQL",
      },
      {
        id: "t-3",
        icon: DiMsqlServer,
        name: "PostgreSQL",
      },
      {
        id: "t-4",
        icon: SiFirebase,
        name: "Firebase",
      },
      {
        id: "t-5",
        icon: SiAmazonaws,
        name: "AWS (S3)",
      },
      {
        id: "t-6",
        icon: SiGit,
        name: "Git",
      },
      {
        id: "t-7",
        icon: AiFillGithub,
        name: "GitHub",
      },
      {
        id: "t-8",
        icon: SiPostman,
        name: "Postman",
      },
    ],
  },
];

export const experiences = [
  {
    organisation: "Rare Labs",
    logo: rarelabs, // Using oracle as a placeholder if rare labs logo is missing
    link: "https://rarelabs.io",
    positions: [
      {
        title: "Software Developer Intern",
        duration: "March 2025 - June 2025",
        content: [
          {
            text: "Developed critical backend APIs and frontend features for a production AI-powered legal-tech platform, supporting the processing of 1000+ legal documents.",
            link: "",
          },
          {
            text: "Engineered an end-to-end Bare Acts guide, optimizing Firebase queries to enable rapid navigation and search across 500+ legal sections.",
            link: "",
          },
          {
            text: "Streamlined data ingestion by implementing a PDF compression pipeline using iLovePDF, reducing file size by 40-50%.",
            link: "",
          },
        ],
      },
    ],
  },
];

export const openSourceContributions = [];

export const projects = [
  {
    id: "project-1",
    title: "OneBox",
    github: "https://github.com/adi-rajput/onebox",
    image: project, // Using urbanHive as placeholder
    content:
      "Engineered a real-time multi-account email dashboard with AI-driven classification. Synced multiple inboxes using IMAP IDLE for near real-time updates. Indexed 30+ days of emails into Elasticsearch for millisecond full-text search. Automated workflows via Slack Webhooks, reducing manual handling by 40%. Developed a RAG-based reply engine using Pinecone embeddings and Gemini for context-aware responses.",
    stack: [
      { id: "icon-1", icon: SiNextdotjs, name: "Next.js" },
      { id: "icon-2", icon: SiTypescript, name: "TypeScript" },
      { id: "icon-3", icon: SiNodedotjs, name: "Node.js" },
      { id: "icon-4", icon: SiExpress, name: "Express.js" },
      { id: "icon-5", icon: SiOpenai, name: "Gemini AI" },
    ],
  },
  {
    id: "project-2",
    title: "Inventory Management System",
    github: "https://github.com/adi-rajput/inventory-tracker",
    image: project, // Using vibeCast as placeholder
    content:
      "Developed a smart inventory tracking system managing 100+ SKUs with real-time stock computation and low-stock alerts. Implemented dead-stock detection based on 30-day inactivity. Designed 4+ analytics dashboards with charts and filters using Chart.js. Applied JWT-based authentication with role-based access control for secure management.",
    stack: [
      { id: "icon-1", icon: SiReact, name: "React" },
      { id: "icon-2", icon: SiTailwindcss, name: "TailwindCSS" },
      { id: "icon-3", icon: SiChartdotjs, name: "Chart.js" },
      { id: "icon-4", icon: SiMongodb, name: "MongoDB" },
      { id: "icon-5", icon: SiNodedotjs, name: "Node.js" },
    ],
  },
  {
    id: "project-3",
    title: "JobHunt",
    github: "https://github.com/adi-rajput/jobhunt",
    image: project  , // Using skyConnect as placeholder
    content:
      "Built a full-stack MERN job-hunting platform supporting 1,000+ users. Designed 20+ REST APIs for job postings, applications, and recruiter workflows. Integrated real-time notifications using Socket.io and secure media uploads via Cloudinary. Implemented job bookmarking and application tracking features for an enhanced user experience.",
    stack: [
      { id: "icon-1", icon: SiReact, name: "React" },
      { id: "icon-2", icon: SiMongodb, name: "MongoDB" },
      { id: "icon-3", icon: SiNodedotjs, name: "Node.js" },
      { id: "icon-4", icon: SiLivechat, name: "Socket.io" },
      { id: "icon-5", icon: SiFirebase, name: "Cloudinary" },
    ],
  },
];

export const blogPosts = [
  {
    id: "post-1",
    title: "Blog Post 01 - Title",
    link: "#",
    date: new Date().toLocaleDateString(), // Can be edited to any string format
    image: "https://via.placeholder.com/600/92c952",
    tags: [
      {
        id: "tag-1",
        name: "tag 01",
      },
      {
        id: "tag-2",
        name: "tag 03",
      },
      {
        id: "tag-3",
        name: "tag 03",
      },
    ],
  },
  {
    id: "post-2",
    title: "Blog Post 02 - Title",
    link: "#",
    date: new Date().toLocaleDateString(),
    image: "https://via.placeholder.com/600/d32776",
    tags: [
      {
        id: "tag-1",
        name: "tag 01",
      },
      {
        id: "tag-2",
        name: "tag 03",
      },
      {
        id: "tag-3",
        name: "tag 03",
      },
    ],
  },
  {
    id: "post-3",
    title: "Blog Post 03 - Title",
    link: "#",
    date: new Date().toLocaleDateString(),
    image: "https://via.placeholder.com/600/771796",
    tags: [
      {
        id: "tag-1",
        name: "tag 01",
      },
      {
        id: "tag-2",
        name: "tag 03",
      },
      {
        id: "tag-3",
        name: "tag 03",
      },
    ],
  },
];

export const stats = [
  {
    id: "stats-1",
    title: "Questions Solved",
    value: "500+",
  },
  {
    id: "stats-2",
    title: "CodeChef Rating",
    value: "1560",
  },
  {
    id: "stats-3",
    title: "LeetCode Rank",
    value: "Top 10%",
  },
];

export const extraCurricular = [];

export const socialMedia = [
  {
    id: "social-media-1",
    icon: AiFillLinkedin,
    link: "https://linkedin.com/in/adi-rajput",
  },
  {
    id: "social-media-2",
    icon: AiFillGithub,
    link: "https://github.com/adi-rajput",
  },
  {
    id: "social-media-3",
    icon: AiFillMail,
    link: "mailto:aditya.rajput.career@gmail.com",
  },
  {
    id: "social-media-4",
    icon: AiOutlineTwitter,
    link: "https://x.com/adi_rajput_x",
  },
  {
    id: "social-media-5",
    icon: AiFillInstagram,
    link: "https://www.instagram.com/aditya_rajput_insta/",
  },
];

export const aboutMe = {
  name: "Aditya Rajput",
  tagLine:
    "🇮🇳🇮🇳 | Software Engineer | MERN | Next.js | IIIT Ranchi @Final Year | DS & AI",
  intro:
    "I am a Software Engineer based in India, specializing in full-stack development with a strong focus on AI-powered applications and scalable system design. Currently pursuing my B.Tech at IIIT Ranchi, I have experience building production-level legal-tech platforms, real-time communication systems, and data-driven dashboards. I am passionate about optimizing performance and creating seamless user experiences through modern technologies.",
};
