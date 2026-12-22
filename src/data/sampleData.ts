import type {
  Profile,
  Project,
  Technology,
  SkillCategory,
  Experience,
  SocialLink,
  NavigationItem,
  ContactFormValues,
} from "@/types";

export const sampleTechnologies: Technology[] = [
  {
    id: "typescript",
    name: "TypeScript",
    iconKey: "typescript",
    color: "#3178C6",
  },
  {
    id: "git",
    name: "Git",
    iconKey: "git",
    color: "#F05032",
  },
];

export const sampleProfile: Profile = {
  fullName: "Your Name",
  displayName: "Your Name",
  initials: "YN",

  designation: "Professional Designation",
  tagline: "Building meaningful digital experiences.",
  introduction: "A sample portfolio introduction.",

  biography: ["This is a temporary biography for data model verification."],

  email: "example@example.com",

  availability: "available",

  statistics: [
    {
      id: "experience",
      label: "Years of experience",
      value: 4,
      suffix: "+",
    },
    {
      id: "projects",
      label: "Projects completed",
      value: 10,
      suffix: "+",
    },
    {
      id: "technologies",
      label: "Technologies explored",
      value: 2,
    },
    {
      id: "platforms",
      label: "Platforms supported",
      value: 1,
    },
  ],

  strengths: [
    {
      id: "problem-solving",
      title: "Problem Solving",
      description: "Finding practical solutions to technical challenges.",
      iconKey: "lightbulb",
    },
  ],
};

export const sampleProjects: Project[] = [
  {
    id: "sample-project",
    slug: "sample-project",

    title: "Sample Project",
    shortDescription: "A temporary project for testing our data models.",

    overview: ["This project demonstrates our case study data structure."],

    category: "personal",
    status: "completed",

    featured: true,
    featuredOrder: 1,

    thumbnail: {
      src: "images/sample-project.webp",
      alt: "Sample project preview",
    },

    technologyIds: ["typescript", "git"],
    platforms: ["Web"],

    role: "Developer",

    responsibilities: [
      "Implement reusable components.",
      "Maintain project architecture.",
    ],

    challenges: [
      {
        id: "sample-challenge",
        title: "Component Reusability",
        challenge: "Repeated implementation of similar UI elements.",
        solution: "Create a shared component library.",
        result: "Improved consistency and maintainability.",
      },
    ],
  },
];

export const sampleSkills: SkillCategory[] = [
  {
    id: "development",
    title: "Development",
    technologyIds: ["typescript", "git"],
    featured: true,
    displayOrder: 1,
  },
];

export const sampleExperience: Experience[] = [
  {
    id: "sample-experience",
    company: "Example Company",
    designation: "Developer",
    employmentType: "full-time",

    period: {
      startDate: "2023-01",
      endDate: "2025-06",
    },

    responsibilities: ["Develop and maintain application features."],

    technologyIds: ["typescript", "git"],
    relatedProjectIds: ["sample-project"],
  },
];

export const sampleSocialLinks: SocialLink[] = [
  {
    id: "email",
    platform: "email",
    label: "Email",
    url: "mailto:example@example.com",
    placements: ["hero", "contact", "footer"],
  },
];

export const sampleNavigation: NavigationItem[] = [
  {
    id: "about",
    label: "About",
    target: {
      type: "section",
      sectionId: "about",
    },
    placements: ["navbar", "mobile", "footer"],
  },
  {
    id: "all-projects",
    label: "All Projects",
    target: {
      type: "route",
      path: "/projects",
    },
    placements: ["footer"],
  },
];

export const sampleContactForm: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
