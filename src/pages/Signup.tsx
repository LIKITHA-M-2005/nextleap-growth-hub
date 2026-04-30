import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/nextleap-logo.jpg";
import heroImage from "@/assets/hero-illustration.png";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "", interests: "" });
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("Please fill in required fields");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");

    setLoading(true);
    const interests = form.interests.split(",").map((s) => s.trim()).filter(Boolean);

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: { name: form.name, age: form.age, interests },
      },
    });

    if (error) {
      setLoading(false);
      if (error.message.toLowerCase().includes("registered")) {
        return toast.error("This email is already registered. Try logging in instead.");
      }
      return toast.error(error.message);
    }

    if (data.user) {
      // Update profile row (auto-created by trigger). Non-blocking — don't let it stop navigation.
      supabase
        .from("profiles")
        .update({ email: form.email, name: form.name, age: form.age, interests })
        .eq("id", data.user.id)
        .then(({ error: pErr }) => {
          if (pErr) console.error("Profile update failed:", pErr);
        });

      localStorage.setItem(
        "nextleap_user",
        JSON.stringify({ name: form.name, email: form.email, age: form.age, interests, skills: [] })
      );
    }

    setLoading(false);
    toast.success("Welcome to NextLeap! 🚀");
    navigate("/dashboard");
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
                {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating account...</> : "Join NextLeap"}
              </Button>
            </form>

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
