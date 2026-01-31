
import { LucideIcon, Mail, Github, Linkedin, Twitter, ExternalLink, Code2, Brain, Zap, Film, Music, TrendingUp } from "lucide-react";

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  link?: string;
  details?: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  tags?: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Interest {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  link?: string;
}

export const DATA = {
  hero: {
    name: "Suyash Singh",
    tagline: "Engineer. Researcher. Builder.",
    bio: "Third-year Computer Science Engineering (Data Science) student with a versatile skill set spanning Full-Stack Development and Machine Learning. Experienced in architecting scalable microservices, deploying AI-driven web interfaces, and conducting deep learning research. Proficient in modern stacks (Next.js, TypeScript) and cloud infrastructure (Docker, Redis), with a proven ability to deliver production-ready solutions and technical documentation.",
    location: "Bengaluru, India",
    socials: [
      { name: "GitHub", icon: Github, link: "https://github.com/anothercodingguy" },
      { name: "LinkedIn", icon: Linkedin, link: "https://www.linkedin.com/in/suyashin/" },
      { name: "Email", icon: Mail, link: "mailto:suyash.strive@gmail.com" },
    ]
  },
  projects: [
    {
      title: "ReachInbox",
      tagline: "Full-stack email scheduling platform",
      description: "Architected a microservices-based system with rate-limiting via Lua scripts and sliding window algorithms.",
      tech: ["TypeScript", "Next.js", "Redis", "Docker", "BullMQ"],
      link: "https://reachinbox-frontend-1cxx.onrender.com",
      details: [
        "Architected a microservices-based system",
        "Implemented rate-limiting via Lua scripts",
        "Used sliding window algorithms for fairness"
      ]
    },
    {
      title: "Dhanvantri",
      tagline: "AI Healthcare Interface",
      description: "Real-time voice-enabled chat interface with streaming responses and dynamic UI feedback loops.",
      tech: ["React", "Python", "Web Speech API", "Docker"],
      link: "https://dhanvantri-app.onrender.com/",
      details: [
        "Real-time voice-enabled chat interface",
        "Streaming responses for low latency",
        "Dynamic UI feedback loops"
      ]
    },
    {
      title: "Self-Erasing Neural Networks",
      tagline: "Research Paper (ICDDS 2025)",
      description: "Published researcher on machine unlearning and privacy/performance trade-offs.",
      tech: ["Python", "PyTorch", "Matplotlib"],
      link: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11344675",
      details: [
        "Published at ICDDS 2025",
        " focused on machine unlearning",
        "Analyzed privacy/performance trade-offs"
      ]
    }
  ] as Project[],
  certifications: [
    {
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      year: "2024"
    },
    {
      title: "Machine Learning Specialization",
      issuer: "IBM",
      year: "2023"
    },
    {
      title: "Full Stack Web Development",
      issuer: "Udemy",
      year: "2022"
    }
  ] as Certification[],
  experience: [
    {
      role: "R&D Intern",
      company: "IEEE Computer Society Bangalore",
      period: "Present",
      description: [
        "Formulated tech specs and documentation for emerging tech stacks.",
      ],
      tags: ["Technical Writing", "R&D", "Documentation"]
    },
    {
      role: "Project Head",
      company: "MBOSC",
      period: "2023 - 2024",
      description: [
        "Managed open-source web projects.",
        "Organized workshops for 200+ students."
      ],
      tags: ["Leadership", "Management", "Open Source"]
    },
    {
      role: "Project Head",
      company: "Electrovista",
      period: "2022 - 2023",
      description: [
        "Coordinated large-scale hackathons."
      ],
      tags: ["Event Management", "Coordination"]
    }
  ] as Experience[],
  skills: [
    {
      category: "Core",
      items: ["Python", "TypeScript", "C++", "SQL"]
    },
    {
      category: "Stack",
      items: ["Next.js", "React", "Node.js", "Docker", "Redis", "PostgreSQL"]
    },
    {
      category: "ML / AI",
      items: ["PyTorch", "TensorFlow", "LLMs", "Computer Vision"]
    }
  ] as Skill[],
  interests: [
    {
      title: "Writing",
      description: "Creative writing and introspective essays.",
      icon: Code2
    },
    {
      title: "Filmmaking",
      description: "Screenwriting and short film production.",
      icon: Film
    },
    {
      title: "Music",
      description: "Composite and acoustic guitar/piano playing.",
      icon: Music
    },
    {
      title: "Finance",
      description: "Developing alpha factors for quantitative finance (WorldQuant).",
      icon: TrendingUp
    }
  ] as Interest[]
};
