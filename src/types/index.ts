export type Language = "es" | "en";
export type Theme = "light" | "dark";

export interface Translation {
  nav: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  home: {
    greeting: string;
    name: string;
    title: string;
    description: string;
    cta: string;
    stats: {
      projects: { number: string; label: string };
      experience: { number: string; label: string };
      clients: { number: string; label: string };
    };
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    skillsTitle: string;
    skills: string[];
    features: Array<{
      title: string;
      desc: string;
    }>;
  };
  projects: {
    title: string;
    subtitle: string;
    viewCode: string;
    viewDemo: string;
    items: Array<{
      title: string;
      desc: string;
      tags: string[];
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
      success: string;
      error: string;
    };
    info: {
      title: string;
      email: string;
      location: string;
      available: string;
    };
  };
  footer: {
    rights: string;
    made: string;
    by: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
