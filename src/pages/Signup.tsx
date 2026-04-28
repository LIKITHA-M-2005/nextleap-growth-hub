import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/assets/nextleap-logo.jpg";
import heroImage from "@/assets/hero-illustration.png";

const Signup = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "", interests: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true });
  }, [user, navigate]);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("Please fill in required fields");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          name: form.name,
          age: form.age,
          interests: form.interests.split(",").map((s) => s.trim()).filter(Boolean),
        },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome to NextLeap! 🚀");
    navigate("/dashboard");
  };

  const handleGoogle = async () => {
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin + "/dashboard",
    });
    if (result.error) toast.error("Google sign-in failed");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-gradient-soft">
      {/* Left: Branding / illustration */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden gradient-hero-bg p-12 text-primary-foreground">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-accent/40 blur-3xl" />
        </div>

        <Link to="/" className="relative z-10 flex items-center gap-2">
          <img src={logo} alt="NextLeap" className="h-10 w-10 rounded-xl object-cover shadow-glow" />
          <span className="font-display text-2xl font-bold">NextLeap</span>
        </Link>

        <div className="relative z-10 flex flex-1 items-center justify-center py-10">
          <img src={heroImage} alt="NextLeap illustration" className="max-h-[380px] w-auto drop-shadow-2xl" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-medium">Join 10,000+ ambitious youth</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight">
            Take the leap. Build your future.
          </h2>
          <p className="mt-2 text-sm text-primary-foreground/80 max-w-sm">
            Free access to opportunities, mentors, and a community that actually moves you forward.
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="relative flex items-center justify-center px-4 py-12">
        <Link to="/" className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>

        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center justify-center gap-2 lg:hidden">
            <img src={logo} alt="NextLeap" className="h-10 w-10 rounded-xl object-cover" />
            <span className="font-display text-2xl font-bold">NextLeap</span>
          </Link>

          <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-elegant">
            <h1 className="font-display text-3xl font-bold">Take the leap</h1>
            <p className="mt-2 text-sm text-muted-foreground">Create your free account in seconds.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jordan Lee" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" min={12} max={25} value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="18" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">Interests <span className="text-muted-foreground">(optional)</span></Label>
                <Input id="interests" value={form.interests} onChange={(e) => set("interests", e.target.value)} placeholder="Design, Web Dev, AI" />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full mt-2" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Join NextLeap"}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border/60" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">or</span></div>
            </div>

            <Button type="button" variant="outline" size="lg" className="w-full" onClick={handleGoogle}>
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
              Continue with Google
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
