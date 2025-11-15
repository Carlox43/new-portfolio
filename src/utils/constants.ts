import type { SocialLink } from "../types";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/Carlox43",
    icon: "Github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/carlos-jos%C3%A9-salazar-%C3%A1vila-509a692b1/",
    icon: "Linkedin",
  },
  {
    name: "Email",
    url: "carlossalazara43@gmail.com",
    icon: "Mail",
  },
];

export const STORAGE_KEYS = {
  THEME: "portfolio-theme",
  LANGUAGE: "portfolio-language",
} as const;

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  PROJECTS: "/projects",
  CONTACT: "/contact",
} as const;

export const ANIMATION_DURATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.6,
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
} as const;
