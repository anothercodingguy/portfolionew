
"use client";

import { Project } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.12, duration: 0.6, ease: "easeOut" }}
            className="group relative paper-card rounded-lg p-6 sm:p-8"
        >
            {/* Top row: date-like accent + arrow */}
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-sm text-muted mt-1 font-serif italic">
                        {project.tagline}
                    </p>
                </div>
                {project.link && (
                    <div className="text-border group-hover:text-accent transition-colors mt-1">
                        <ArrowUpRight size={20} />
                    </div>
                )}
            </div>

            <p className="text-sm text-foreground/70 mb-6 leading-relaxed max-w-xl">
                {project.description}
            </p>

            {/* Tech tags — botanical pill style */}
            <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                    <span
                        key={t}
                        className="text-xs px-3 py-1 bg-accent/8 text-accent border border-accent/15 rounded-full font-medium hover:bg-accent/15 transition-colors"
                    >
                        {t}
                    </span>
                ))}
            </div>

            {/* Clickable overlay if link exists */}
            {project.link && (
                <Link href={project.link} target="_blank" className="absolute inset-0 z-10 rounded-lg">
                    <span className="sr-only">View {project.title}</span>
                </Link>
            )}
        </motion.div>
    );
}
