
import { Experience } from "@/lib/data";

export function TimelineItem({ item }: { item: Experience }) {
    return (
        <div className="py-1">
            <div className="flex flex-col mb-1">
                <span className="text-xs text-muted font-sans mb-1">{item.period}</span>
                <h4 className="text-accent font-medium text-[15px]">
                    {item.role} <span className="text-muted/60">—</span> <span className="text-foreground">{item.company}</span>
                </h4>
            </div>

            <ul className="list-none space-y-1 mb-3">
                {item.description.map((desc, i) => (
                    <li key={i} className="text-sm text-muted leading-relaxed pl-0">
                        {desc}
                    </li>
                ))}
            </ul>

            {item.tags && (
                <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted font-medium hover:text-accent hover:border-accent transition-colors cursor-default">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
