export type NavBarLink = {
  title: string;
  url: string;
  external?: boolean;
};

export type SocialLink = {
  title: string;
  url: string;
  icon: string;
  external?: boolean;
};

export type Identity = {
  name: string;
  logo: string;
  email: string;
};

export type SEOInfo = {
  title: string;
  description: string;
  image: string;
};

export type HomePageContent = {
  seo: SEOInfo;
  role: string;
  description: string;
  socialLinks: SocialLink[];
  links: {
    title: string;
    url: string;
    external?: boolean;
  }[];
};

export type ResumeItem = {
  title: string;
  company: {
    name: string;
    image?: string;
    url: string;
  };
  date: string;
  details?: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type CertificationItem = {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
};

export type AboutPageContent = {
  seo: SEOInfo;
  subtitle: string;
  about: {
    description: string;
    image_l?: {
      url: string;
      alt: string;
    };
    image_r?: {
      url: string;
      alt: string;
    };
  };
  work: {
    description: string;
    items: ResumeItem[];
  };
  education?: {
    description?: string;
    items: ResumeItem[];
  };
  skills?: SkillGroup[];
  certifications?: CertificationItem[];
  connect: {
    description: string;
    links: SocialLink[];
  };
};

export type ProjectStatus = "In Progress" | "Planned" | "Shipped";

export type Project = {
  title: string;
  description: string;
  image?: string;
  year: string;
  status?: ProjectStatus | string;
  tags?: string[];
  url: string;
};

export type ProjectPageContent = {
  seo: SEOInfo;
  subtitle: string;
  projects: Project[];
};

export type BlogPageContent = {
  seo: SEOInfo;
  subtitle: string;
};
