
import { Experience } from "@/lib/data";

export function TimelineItem({ item }: { item: Experience }) {
    return (
        <div className="group py-4 relative pl-6 border-l-2 border-border-light hover:border-accent/40 transition-colors">
            {/* Green dot on timeline */}
            <div className="absolute left-[-5px] top-6 w-2 h-2 rounded-full bg-border group-hover:bg-accent transition-colors" />

            <div className="flex flex-col mb-2">
                <span className="text-xs text-muted font-sans tracking-wide uppercase mb-1">
                    {item.period}
                </span>
                <h4 className="font-serif text-base md:text-lg font-medium text-accent">
                    {item.role}{" "}
                    <span className="text-muted/60">—</span>{" "}
                    <span className="text-foreground">{item.company}</span>
                </h4>
            </div>

            <ul className="list-none space-y-1 mb-3">
                {item.description.map((desc, i) => (
                    <li key={i} className="text-sm text-foreground/70 leading-relaxed pl-0">
                        {desc}
                    </li>
                ))}
            </ul>

            {item.tags && (
                <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-[10px] px-2.5 py-0.5 rounded-full border border-border-light text-muted font-medium bg-cream hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-colors cursor-default"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
