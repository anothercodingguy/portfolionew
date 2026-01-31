
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export function Section({ children, className, id }: SectionProps) {
    return (
        <section id={id} className={cn("py-1 md:py-2 max-w-3xl mx-auto px-6", className)}>
            {children}
        </section>
    );
}
