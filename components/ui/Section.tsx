
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    divider?: boolean;
}

export function Section({ children, className, id, divider = false }: SectionProps) {
    return (
        <>
            {divider && (
                <div className="max-w-5xl mx-auto px-6 md:px-12">
                    <div className="botanical-divider" />
                </div>
            )}
            <section
                id={id}
                className={cn(
                    "py-8 md:py-14 max-w-5xl mx-auto px-6 md:px-12",
                    className
                )}
            >
                {children}
            </section>
        </>
    );
}
