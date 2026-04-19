import { Compass, Code2, Users, Bookmark } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Opportunity Feed",
    description: "Curated jobs, internships, hackathons, and learning programs — all in one focused feed.",
  },
  {
    icon: Code2,
    title: "Skill-Based Profile",
    description: "Showcase what you can build. Add skills like HTML, Java, or design to stand out.",
  },
  {
    icon: Users,
    title: "Peer Connect",
    description: "Find people who share your interests and connect to learn, build, and grow together.",
  },
  {
    icon: Bookmark,
    title: "Save for Later",
    description: "Bookmark opportunities that catch your eye and revisit them when you're ready.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="container">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex rounded-full border border-border/60 bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            Everything you need to take the leap
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            A social platform that{" "}
            <span className="gradient-text">actually grows you</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Four focused features. Zero distractions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
