import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Briefcase, GraduationCap, Users } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container grid gap-12 py-20 md:py-32 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <div className="flex flex-col justify-center animate-fade-up">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-1.5 backdrop-blur shadow-soft">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">Built for ambitious young people</span>
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            From scrolling to{" "}
            <span className="gradient-text">succeeding</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            NextLeap is the growth-first social platform where students and early professionals
            discover real opportunities, build skills, and connect with peers who push them forward.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="xl" variant="hero" asChild>
              <Link to="/signup">
                Join Free <ArrowRight className="ml-1 h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <a href="#features">See how it works</a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
            <Stat icon={Briefcase} value="2.5k+" label="Opportunities" />
            <Stat icon={GraduationCap} value="50+" label="Skill paths" />
            <Stat icon={Users} value="10k+" label="Peers" />
          </div>
        </div>

        {/* Right */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <div className="relative animate-float">
            <img
              src={heroImage}
              alt="NextLeap opportunity feed preview with floating job and learning cards"
              width={1280}
              height={1024}
              className="rounded-3xl shadow-elegant border border-border/40"
            />
          </div>

          {/* Floating chips */}
          <div className="absolute -left-4 top-12 hidden rounded-2xl border border-border/60 bg-card/90 p-4 shadow-card backdrop-blur md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-semibold">Frontend Intern</div>
                <div className="text-xs text-muted-foreground">Remote · Apply now</div>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 bottom-12 hidden rounded-2xl border border-border/60 bg-card/90 p-4 shadow-card backdrop-blur md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-sm font-semibold">Free Python Bootcamp</div>
                <div className="text-xs text-muted-foreground">Starts Monday</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div>
    <Icon className="mb-2 h-5 w-5 text-primary" />
    <div className="font-display text-2xl font-bold">{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);
