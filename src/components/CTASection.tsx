import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section id="cta" className="py-24 md:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-hero p-12 text-center shadow-elegant md:p-20">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
              Your next opportunity is one tap away
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-primary-foreground/90">
              Join thousands of young people choosing growth over scrolling.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button size="xl" asChild className="bg-background text-foreground hover:bg-background/90 hover:scale-105">
                <Link to="/signup">
                  Create your free account <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
