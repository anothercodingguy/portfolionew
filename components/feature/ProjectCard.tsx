
"use client";

import { Project } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group relative border border-neutral-900 bg-neutral-950/50 p-6 sm:p-8 hover:border-neutral-800 transition-colors"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-mono font-medium text-neutral-100 group-hover:text-white transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-sm text-neutral-500 mt-1">{project.tagline}</p>
                </div>
                {project.link && (
                    <div className="text-neutral-600 group-hover:text-white transition-colors">
                        <ArrowUpRight size={18} />
                    </div>
                )}
            </div>

            <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-neutral-900 text-neutral-400 border border-neutral-800 rounded-sm font-mono">
                        {t}
                    </span>
                ))}
            </div>

            {/* Clickable overlay if link exists */}
            {project.link && (
                <Link href={project.link} target="_blank" className="absolute inset-0 z-10">
                    <span className="sr-only">View {project.title}</span>
                </Link>
            )}
        </motion.div>
    );
}
