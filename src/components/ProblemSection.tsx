import { X, Check } from "lucide-react";

const bad = [
  "Endless scrolling and gossip",
  "Comparison and pressure",
  "No path to real opportunities",
  "Time spent, nothing built",
];

const good = [
  "Curated career & skill content",
  "Peers who share your goals",
  "Real internships & programs",
  "Time invested, momentum built",
];

export const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 md:py-32 bg-gradient-soft">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Social media wasn't built for{" "}
            <span className="gradient-text">your future</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Most platforms reward distraction. NextLeap rewards progress.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">
              The old way
            </div>
            <ul className="space-y-4">
              {bad.map((b) => (
                <li key={b} className="flex items-start gap-3 text-muted-foreground">
                  <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-primary/30 bg-gradient-card p-8 shadow-glow">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              The NextLeap way
            </div>
            <ul className="space-y-4">
              {good.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="font-medium">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
