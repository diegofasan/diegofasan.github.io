import type {
  NavBarLink,
  SocialLink,
  Identity,
  AboutPageContent,
  ProjectPageContent,
  BlogPageContent,
  HomePageContent,
} from "./types/config";

export const identity: Identity = {
  name: "Diego A. Fabian Sanchez",
  logo: "/avatar.jpg",
  email: "",
};

export const navBarLinks: NavBarLink[] = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "About",
    url: "/about",
  },
  {
    title: "Projects",
    url: "/projects",
  },
];

export const socialLinks: SocialLink[] = [
  {
    title: "GitHub",
    url: "https://github.com/diegofasan",
    icon: "mdi:github",
    external: true,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/difasan/",
    icon: "mdi:linkedin",
    external: true,
  },
];

// Home (/)
export const homePageContent: HomePageContent = {
  seo: {
    title: "Diego A. Fabian Sanchez (@diegofasan)",
    description:
      "Data & AI Engineer at Google Cloud and M.S. CS student at UT Austin. Focusing on applied data/AI architecture, low-level systems, and clean software engineering.",
    image: identity.logo,
  },
  role: "Data & AI Engineer at Google Cloud · M.S. CS @ UT Austin",
  description:
    "Digital Systems & Robotics engineer based in Mexico City with 7+ years across cloud data platforms, governed GenAI architectures, and applied ML. Currently pursuing an M.S. in Computer Science at UT Austin, focusing on data/AI research, low-level systems, and clean software architecture.",
  socialLinks: socialLinks,
  links: [
    {
      title: "Work Tracker",
      url: "/projects",
    },
    {
      title: "Intro Resume",
      url: "/about",
    },
  ],
};

// About (/about)
export const aboutPageContent: AboutPageContent = {
  seo: {
    title: "About | Diego A. Fabian Sanchez (@diegofasan)",
    description:
      "Experience, UT Austin M.S. CS coursework, core engineering stack, and Google Cloud certifications.",
    image: identity.logo,
  },
  subtitle: "Intro resume — experience, education, core stack, and certifications",
  about: {
    description: `
I'm a Data & AI Engineer at Google Cloud in Mexico City with 7+ years of experience building regulated cloud lakehouses, governed semantic layers, and production ML/GenAI workflows.
<br/><br/>
Alongside my industry work, I'm pursuing an <strong>M.S. in Computer Science at UT Austin</strong> (Sep 2025 – May 2028) focused on parallel systems, algorithms, virtualization, and deep learning.
<br/><br/>
I care about how models and data pipelines behave under real hardware, latency, and governance constraints—and I use this space to track clean, reproducible engineering builds.`,
  },
  work: {
    description: `7+ years across enterprise cloud data architecture, global GenAI support leadership, and applied ML/CV engineering.`,
    items: [
      {
        title: "Customer Engineer, Data Analytics & AI",
        company: {
          name: "Google Cloud · Mexico City",
          url: "https://cloud.google.com",
        },
        date: "Aug 2024 – Present",
        details:
          "Architected regulated open lakehouses (<20 min batch SLAs, PSC, VPC-SC, Cloud DLP), eliminated 128x fan-out distortion across 15.9M records in BigQuery Data Vault 2.0, delivered 1.4–1.8s ISO GQL graph detection, and built dual-MCP + Dataplex semantic layers with ADK and TimesFM/TabFM.",
      },
      {
        title: "Technical Solutions Engineer (Data & AI) & Global Gen AI Support Lead",
        company: {
          name: "Google Cloud · Mexico City",
          url: "https://cloud.google.com",
        },
        date: "Jun 2021 – Jul 2024",
        details:
          "Led global GenAI technical support readiness and Anthropic model onboarding on GCP; resolved production failures across Vertex AI, AI Platform, and Dialogflow and built internal root-cause automation tooling.",
      },
      {
        title: "Software Engineer, Innovation & Applied AI",
        company: {
          name: "Softtek · Mexico City",
          url: "https://www.softtek.com",
        },
        date: "May 2019 – Jun 2021",
        details:
          "Built production NLP (BERT NER) and computer vision backends on Azure for enterprise retail and automotive clients, plus Edge CV pipelines on Raspberry Pi using TensorFlow Lite, OpenCV, and AKS.",
      },
    ],
  },
  education: {
    description: `Graduate computer science rigor paired with an honors foundation in Digital Systems & Robotics.`,
    items: [
      {
        title: "M.S. in Computer Science",
        company: {
          name: "The University of Texas at Austin",
          url: "https://www.cs.utexas.edu",
        },
        date: "Sep 2025 – May 2028",
        details:
          "Completed: CS 380P Parallel Systems (CUDA, Rust, Go, C++ MPI), CS 388G Algorithms: Techniques and Theory, CS 394D Deep Learning (PyTorch, transformers, generative models). In Progress (Fall 2026): CS 360V Virtualization, CS 383C Advanced Linear Algebra for Computing.",
      },
      {
        title: "B.Eng. in Digital Systems and Robotics",
        company: {
          name: "Monterrey Institute of Technology and Higher Education (ITESM)",
          url: "https://tec.mx",
        },
        date: "May 2019",
        details:
          "Graduated with Honors · Best Student in Class Award · GPA: 92.4 / 100.",
      },
    ],
  },
  skills: [
    {
      category: "Languages & Systems",
      items: [
        "Python",
        "SQL",
        "Go",
        "Rust",
        "C / C++ MPI",
        "CUDA",
        "JavaScript",
        "Linux",
        "Docker",
        "Kubernetes",
      ],
    },
    {
      category: "Data Platforms & Governance",
      items: [
        "BigQuery (ISO GQL, BI Engine, MEASURE)",
        "Dataplex Universal Catalog",
        "Dataform",
        "dbt",
        "Airflow / Composer 3",
        "Dataflow",
        "Spark / Dataproc",
        "Iceberg / BigLake",
        "Data Vault 2.0",
        "LookML",
        "PostgreSQL",
      ],
    },
    {
      category: "Agentic AI & ML",
      items: [
        "ADK",
        "Agent Harnessing",
        "MCP",
        "LangGraph",
        "LangChain",
        "Vertex AI",
        "PyTorch",
        "TensorFlow / TFLite",
        "ONNX",
        "OpenCV",
        "TimesFM / TabFM",
        "VECTOR_SEARCH",
      ],
    },
    {
      category: "Cloud & Security",
      items: [
        "GCP (PSC, VPC-SC, Cloud DLP, Policy Tags)",
        "Azure",
      ],
    },
  ],
  certifications: [
    {
      name: "Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2025",
    },
    {
      name: "Professional Data Engineer",
      issuer: "Google Cloud",
      date: "2025",
    },
    {
      name: "Professional Machine Learning Engineer",
      issuer: "Google Cloud",
      date: "2023",
    },
  ],
  connect: {
    description: `Open to discussing data/AI systems, agentic architectures, low-level performance, and software engineering.`,
    links: socialLinks,
  },
};

// Projects (/projects)
export const projectsPageContent: ProjectPageContent = {
  seo: {
    title: "Projects | Diego A. Fabian Sanchez (@diegofasan)",
    description:
      "GitHub work tracker: systems builds, UT Austin graduate projects, and applied data/AI engineering.",
    image: identity.logo,
  },
  subtitle:
    "GitHub work tracker — drafted privately, published at MVP + Case Study.",
  projects: [
    {
      title: "Parallel & Distributed Systems Suite (UT Austin CS 380P)",
      description:
        "Completed M.S. CS coursework: five concurrency and distributed computing workloads spanning CUDA, Rust, Go, and C++ MPI, focused on synchronization, memory layout, and scaling behavior.",
      year: "2026",
      status: "M.S. Coursework",
      tags: ["CUDA", "Rust", "Go", "C++ MPI"],
      url: "https://github.com/diegofasan",
    },
    {
      title: "Autonomous Vision & Racing Agent (UT Austin CS 394D)",
      description:
        "Completed M.S. CS coursework: PyTorch perception and control agent for SuperTuxKart combining deep visual feature extraction with transformer and generative policy architectures.",
      year: "2026",
      status: "M.S. Coursework",
      tags: ["PyTorch", "Computer Vision", "Deep Learning"],
      url: "https://github.com/diegofasan",
    },
  ],
};

// Blog (/blog)
export const blogPageContent: BlogPageContent = {
  seo: {
    title: "Blog | Diego A. Fabian Sanchez (@diegofasan)",
    description: "Engineering notes, architecture breakdowns, and case studies.",
    image: identity.logo,
  },
  subtitle: "Engineering notes, architecture breakdowns, and case studies.",
};
