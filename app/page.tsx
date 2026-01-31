
"use client";

import { motion, Variants } from "framer-motion";
import { DATA } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/feature/ProjectCard";
import { TimelineItem } from "@/components/feature/TimelineItem";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Home() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
  };

  return (
    <main className="min-h-screen bg-background pb-20 font-sans text-foreground">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4 md:space-y-8"
      >
        {/* HERO SECTION */}
        <Section className="pt-12 md:pt-20">
          <motion.div variants={item} className="flex flex-col-reverse md:flex-row justify-between items-start gap-8 md:gap-12">
            <div className="flex-1 space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-accent mb-2">
                  {DATA.hero.name}
                </h1>
                <p className="text-base md:text-lg text-foreground/80 font-medium">
                  {DATA.hero.tagline} · {DATA.hero.location}
                </p>
              </div>

              <div className="flex gap-4 text-sm font-medium underline-offset-4">
                {DATA.hero.socials.map((social) => (
                  <Link
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    className="text-foreground hover:text-accent hover:underline transition-colors"
                  >
                    {social.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Image Placeholder Removed */}
          </motion.div>


        </Section>

        {/* ABOUT SECTION */}
        <Section id="about">
          <motion.div variants={item} className="space-y-8">
            <h2 className="text-xs font-sans font-bold text-accent uppercase tracking-[0.2em]">
              About
            </h2>
            <div className="space-y-6">
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed max-w-2xl">
                {DATA.hero.bio}
              </p>

              {/* Skills as Pill Tags immediately after Bio */}
              <div className="flex flex-wrap gap-3">
                {DATA.skills.flatMap(s => s.items).slice(0, 8).map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full border border-border text-xs md:text-sm text-muted font-medium hover:border-accent hover:text-accent transition-colors cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </Section>

        {/* EXPERIENCE SECTION */}
        <Section id="experience">
          <motion.div variants={item}>
            <div className="flex justify-between items-baseline mb-8">
              <h2 className="text-xs font-sans font-bold text-accent uppercase tracking-[0.2em]">
                Experience
              </h2>
            </div>

            <div className="space-y-8">
              {DATA.experience.map((exp) => (
                <TimelineItem key={exp.role + exp.company} item={exp} />
              ))}
            </div>
          </motion.div>
        </Section>

        {/* PROJECTS SECTION */}
        <Section id="projects">
          <motion.div variants={item}>
            <h2 className="text-xs font-sans font-bold text-accent uppercase tracking-[0.2em] mb-12">
              Selected Projects
            </h2>
            <div className="grid gap-6">
              {DATA.projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </motion.div>
        </Section>

        {/* CERTIFICATIONS SECTION */}
        <Section id="certifications">
          <motion.div variants={item}>
            <h2 className="text-xs font-sans font-bold text-accent uppercase tracking-[0.2em] mb-8">
              Certifications
            </h2>
            <div className="space-y-4">
              {DATA.certifications.map((cert) => (
                <div key={cert.title} className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                  <h3 className="text-foreground font-medium text-sm">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted mt-1 sm:mt-0">
                    <span>{cert.issuer}</span>
                    <span className="text-border">•</span>
                    <span>{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* INTERESTS SECTION */}
        <Section id="interests">
          <motion.div variants={item}>
            <h2 className="text-xs font-sans font-bold text-accent uppercase tracking-[0.2em] mb-8">
              Interests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DATA.interests.map((interest) => (
                <div
                  key={interest.title}
                  className="group flex flex-col p-6 border border-neutral-900 bg-neutral-950/30 hover:bg-neutral-900/50 hover:border-neutral-800 transition-all rounded-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <interest.icon size={18} className="text-neutral-600 group-hover:text-accent transition-colors" />
                    <h3 className="text-foreground font-medium group-hover:text-accent transition-colors">
                      {interest.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {interest.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        <Section className="py-8 flex justify-between items-center text-xs text-muted font-sans border-t border-border mt-8">
          <span>© {new Date().getFullYear()} Suyash Singh</span>
          <span>Bengaluru, IN</span>
        </Section>
      </motion.div>
    </main>
  );
}
