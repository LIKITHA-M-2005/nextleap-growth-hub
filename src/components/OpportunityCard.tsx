import { Bookmark, BookmarkCheck, MapPin, Briefcase, GraduationCap, Calendar, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import type { Opportunity, OpportunityType } from "@/data/mockData";

const typeMeta: Record<OpportunityType, { icon: any; color: string }> = {
  Job: { icon: Briefcase, color: "bg-primary/10 text-primary" },
  Internship: { icon: Code2, color: "bg-accent/10 text-accent" },
  Course: { icon: GraduationCap, color: "bg-primary/10 text-primary" },
  Event: { icon: Calendar, color: "bg-accent/10 text-accent" },
};

interface Props {
  opportunity: Opportunity;
  saved: boolean;
  onToggleSave: () => void;
}

export const OpportunityCard = ({ opportunity, saved, onToggleSave }: Props) => {
  const meta = typeMeta[opportunity.type];
  const Icon = meta.icon;

  return (
    <article className="group rounded-3xl border border-border/60 bg-gradient-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${meta.color}`}>
          <Icon className="h-3.5 w-3.5" />
          {opportunity.type}
        </div>
        <button
          onClick={onToggleSave}
          aria-label={saved ? "Remove bookmark" : "Save opportunity"}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
        >
          {saved ? <BookmarkCheck className="h-5 w-5 text-primary" /> : <Bookmark className="h-5 w-5" />}
        </button>
      </div>

      <h3 className="font-display text-lg font-bold leading-tight">{opportunity.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{opportunity.org}</p>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin className="h-3.5 w-3.5" />
        {opportunity.location}
        <span className="mx-1">·</span>
        {opportunity.posted}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {opportunity.tags.map((t) => (
          <span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        <Button
          variant="hero"
          size="sm"
          className="flex-1"
          onClick={() => {
            toast.success(`Applied to ${opportunity.title}!`, {
              description: `Your application to ${opportunity.org} has been submitted.`,
            });
          }}
        >
          {opportunity.type === "Course" || opportunity.type === "Event" ? "Join" : "Apply"}
        </Button>
        <Button variant="outline" size="sm" onClick={onToggleSave}>
          {saved ? "Saved" : "Save"}
        </Button>
      </div>
    </article>
  );
};
