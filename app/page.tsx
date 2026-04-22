
"use client";

import { motion, Variants } from "framer-motion";
import { DATA } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/feature/ProjectCard";
import { TimelineItem } from "@/components/feature/TimelineItem";
import { HeroCanvas } from "@/components/feature/HeroCanvas";
import { Navbar } from "@/components/feature/Navbar";
import { FloatingElements } from "@/components/feature/FloatingElements";
import Link from "next/link";

export default function Home() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
  };

  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      <FloatingElements />

      {/* HERO — Full-screen animated canvas */}
      <HeroCanvas />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        {/* SELECTED PROJECTS */}
        <Section id="projects" className="pt-20 md:pt-28">
          <motion.div variants={item}>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Selected Projects
            </h2>
            <p className="text-muted font-serif italic text-base mb-12 max-w-lg">
              A curated collection of engineering work — from scalable platforms to published research.
            </p>
            <div className="grid gap-6 md:gap-8">
              {DATA.projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </motion.div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" divider>
          <motion.div variants={item}>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-12">
              Experience
            </h2>
            <div className="space-y-0">
              {DATA.experience.map((exp) => (
                <TimelineItem key={exp.role + exp.company} item={exp} />
              ))}
            </div>
          </motion.div>
        </Section>

        {/* ABOUT */}
        <Section id="about" divider>
          <motion.div variants={item} className="space-y-10">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
                About
              </h2>
              <p className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-2xl font-sans">
                {DATA.hero.bio}
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="font-serif text-lg font-medium text-accent mb-4">
                Technologies & Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {DATA.skills.flatMap(s => s.items).map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 rounded-full border border-border-light bg-cream text-sm text-foreground/80 font-medium hover:border-accent hover:text-accent hover:bg-accent/5 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-5 text-sm font-medium">
              {DATA.hero.socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  className="text-accent hover:text-accent-light transition-colors font-serif underline underline-offset-4 decoration-accent/30 hover:decoration-accent"
                >
                  {social.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certifications" divider>
          <motion.div variants={item}>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-8">
              Certifications
            </h2>
            <div className="space-y-0">
              {DATA.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-border-light py-4 last:border-0"
                >
                  <h3 className="text-foreground font-serif font-medium text-base">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted mt-1 sm:mt-0">
                    <span className="font-serif italic">{cert.issuer}</span>
                    <span className="text-border">·</span>
                    <span>{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* INTERESTS */}
        <Section id="interests" divider>
          <motion.div variants={item}>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-8">
              Interests
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DATA.interests.map((interest) => (
                <div
                  key={interest.title}
                  className="group paper-card rounded-lg p-6"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <interest.icon size={18} className="text-border group-hover:text-accent transition-colors" />
                    <h3 className="font-serif text-foreground font-medium group-hover:text-accent transition-colors">
                      {interest.title}
                    </h3>
                  </div>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    {interest.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* FOOTER */}
        <Section className="py-8">
          <div className="botanical-divider mb-8" />
          <div className="flex justify-between items-center text-sm text-muted font-serif">
            <span>© {new Date().getFullYear()} Suyash Singh</span>
            <span className="italic">Bengaluru, India</span>
          </div>
        </Section>
      </motion.div>
    </main>
  );
}
