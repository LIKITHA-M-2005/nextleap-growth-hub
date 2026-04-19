import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "", interests: "" });

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("Please fill in required fields");
    localStorage.setItem("nextleap_user", JSON.stringify({
      name: form.name,
      email: form.email,
      age: form.age,
      interests: form.interests.split(",").map((s) => s.trim()).filter(Boolean),
      skills: [],
    }));
    toast.success("Welcome to NextLeap! 🚀");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-soft px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Rocket className="h-5 w-5 text-primary-foreground" />
          </div>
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
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" min={12} max={25} value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="18" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="interests">Interests <span className="text-muted-foreground">(optional)</span></Label>
              <Input id="interests" value={form.interests} onChange={(e) => set("interests", e.target.value)} placeholder="Design, Web Dev, AI" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full mt-2">Join NextLeap</Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
