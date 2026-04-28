import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Rocket, Compass, Bookmark, User, Users, LogOut, Plus, X, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OpportunityCard } from "@/components/OpportunityCard";
import { opportunities, peers, type OpportunityType } from "@/data/mockData";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { getMyProfile, updateMyProfile, type Profile } from "@/services/profiles";

type Tab = "feed" | "saved" | "connect" | "profile";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>("feed");
  const [filter, setFilter] = useState<OpportunityType | "All">("All");
  const [search, setSearch] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    getMyProfile(user.id)
      .then((p) => setProfile(p))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoadingProfile(false));

    // Local UI-only state for saves/connections (will move to DB in next step)
    setSavedIds(JSON.parse(localStorage.getItem("nextleap_saved") || "[]"));
    setConnectedIds(JSON.parse(localStorage.getItem("nextleap_connected") || "[]"));
  }, [user, authLoading, navigate]);

  const persistSaved = (ids: string[]) => {
    setSavedIds(ids);
    localStorage.setItem("nextleap_saved", JSON.stringify(ids));
  };
  const persistConnected = (ids: string[]) => {
    setConnectedIds(ids);
    localStorage.setItem("nextleap_connected", JSON.stringify(ids));
  };

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    persistSaved(next);
    toast.success(savedIds.includes(id) ? "Removed from saved" : "Saved!");
  };

  const toggleConnect = (id: string) => {
    const next = connectedIds.includes(id) ? connectedIds.filter((x) => x !== id) : [...connectedIds, id];
    persistConnected(next);
    toast.success(connectedIds.includes(id) ? "Disconnected" : "Connected!");
  };

  const addSkill = async () => {
    if (!profile || !user || !newSkill.trim()) return;
    const skills = [...(profile.skills || []), newSkill.trim()];
    try {
      const updated = await updateMyProfile(user.id, { skills });
      setProfile(updated);
      setNewSkill("");
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  const removeSkill = async (s: string) => {
    if (!profile || !user) return;
    try {
      const updated = await updateMyProfile(user.id, {
        skills: (profile.skills || []).filter((x) => x !== s),
      });
      setProfile(updated);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const logout = async () => {
    await signOut();
    navigate("/");
  };

  const filtered = useMemo(() => {
    return opportunities.filter((o) => {
      const okType = filter === "All" || o.type === filter;
      const q = search.toLowerCase();
      const okQ = !q || o.title.toLowerCase().includes(q) || o.org.toLowerCase().includes(q) || o.tags.some((t) => t.toLowerCase().includes(q));
      return okType && okQ;
    });
  }, [filter, search]);

  if (authLoading || loadingProfile || !user || !profile) {
    return (
      <div className="min-h-screen grid place-items-center bg-gradient-soft">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const displayName = profile.name || user.email?.split("@")[0] || "there";
  const initials = displayName.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">NextLeap</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="mr-1 h-4 w-4" /> Log out
          </Button>
        </div>
      </header>

      <div className="container grid gap-8 py-8 lg:grid-cols-[260px_1fr_280px]">
        {/* Sidebar */}
        <aside className="space-y-2 lg:sticky lg:top-24 lg:self-start">
          <NavItem icon={Compass} label="Feed" active={tab === "feed"} onClick={() => setTab("feed")} />
          <NavItem icon={Bookmark} label="Saved" badge={savedIds.length} active={tab === "saved"} onClick={() => setTab("saved")} />
          <NavItem icon={Users} label="Connect" badge={connectedIds.length} active={tab === "connect"} onClick={() => setTab("connect")} />
          <NavItem icon={User} label="Profile" active={tab === "profile"} onClick={() => setTab("profile")} />
        </aside>

        {/* Main */}
        <main className="min-w-0">
          {tab === "feed" && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold">Hey {displayName.split(" ")[0]} 👋</h1>
                <p className="text-muted-foreground">Here's what's new for you today.</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search opportunities..." className="pl-9" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["All", "Job", "Internship", "Course", "Event"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setFilter(t)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        filter === t
                          ? "bg-gradient-primary text-primary-foreground shadow-soft"
                          : "bg-card border border-border/60 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {filtered.map((o) => (
                  <OpportunityCard key={o.id} opportunity={o} saved={savedIds.includes(o.id)} onToggleSave={() => toggleSave(o.id)} />
                ))}
                {filtered.length === 0 && (
                  <p className="text-muted-foreground col-span-full text-center py-12">No opportunities match your search.</p>
                )}
              </div>
            </div>
          )}

          {tab === "saved" && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-bold">Saved opportunities</h1>
              {savedIds.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
                  <Bookmark className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                  <p className="text-muted-foreground">Bookmark opportunities from the feed to find them here.</p>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {opportunities.filter((o) => savedIds.includes(o.id)).map((o) => (
                    <OpportunityCard key={o.id} opportunity={o} saved onToggleSave={() => toggleSave(o.id)} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "connect" && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-bold">Connect with peers</h1>
              <p className="text-muted-foreground">Find people who share your interests and grow together.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {peers.map((p) => {
                  const connected = connectedIds.includes(p.id);
                  return (
                    <div key={p.id} className="flex items-center gap-4 rounded-3xl border border-border/60 bg-gradient-card p-5 shadow-soft">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-lg font-bold text-primary-foreground shadow-glow">
                        {p.initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold truncate">{p.name}</h3>
                        <p className="text-xs text-muted-foreground truncate">{p.role}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {p.skills.map((s) => (
                            <span key={s} className="rounded-full bg-secondary px-2 py-0.5 text-xs">{s}</span>
                          ))}
                        </div>
                      </div>
                      <Button size="sm" variant={connected ? "outline" : "hero"} onClick={() => toggleConnect(p.id)}>
                        {connected ? "Connected" : "Connect"}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="space-y-6">
              <h1 className="font-display text-3xl font-bold">Your profile</h1>
              <div className="rounded-3xl border border-border/60 bg-card p-8 shadow-soft">
                <div className="flex items-center gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-primary text-2xl font-bold text-primary-foreground shadow-glow">
                    {initials}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold">{displayName}</h2>
                    <p className="text-muted-foreground">{user.email}</p>
                    {profile.age && <p className="text-sm text-muted-foreground">Age {profile.age}</p>}
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {(profile.skills || []).map((s) => (
                      <span key={s} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                        {s}
                        <button onClick={() => removeSkill(s)} aria-label={`Remove ${s}`}><X className="h-3.5 w-3.5" /></button>
                      </span>
                    ))}
                    {(!profile.skills || profile.skills.length === 0) && (
                      <p className="text-sm text-muted-foreground">No skills yet — add some below.</p>
                    )}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                      placeholder="e.g. React, Java, Figma"
                    />
                    <Button onClick={addSkill} variant="hero"><Plus className="h-4 w-4" /> Add</Button>
                  </div>
                </div>

                {profile.interests && profile.interests.length > 0 && (
                  <div className="mt-8">
                    <h3 className="font-semibold mb-3">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map((i) => (
                        <span key={i} className="rounded-full bg-secondary px-3 py-1.5 text-sm">{i}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        {/* Right rail */}
        <aside className="hidden space-y-4 lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="rounded-3xl border border-border/60 bg-gradient-card p-6 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-sm font-bold text-primary-foreground shadow-glow">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="font-semibold truncate">{displayName}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Mini label="Skills" value={(profile.skills || []).length} />
              <Mini label="Saved" value={savedIds.length} />
              <Mini label="Peers" value={connectedIds.length} />
            </div>
            <Button variant="soft" size="sm" className="mt-4 w-full" onClick={() => setTab("profile")}>View profile</Button>
          </div>

          <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
            <h3 className="font-display font-bold mb-1">Daily nudge</h3>
            <p className="text-sm text-muted-foreground">Apply to one opportunity today. Small leaps compound.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

const NavItem = ({ icon: Icon, label, active, onClick, badge }: { icon: any; label: string; active: boolean; onClick: () => void; badge?: number }) => (
  <button
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
      active ? "bg-gradient-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-card hover:text-foreground"
    }`}
  >
    <Icon className="h-5 w-5" />
    <span className="flex-1 text-left">{label}</span>
    {badge ? (
      <span className={`rounded-full px-2 py-0.5 text-xs ${active ? "bg-primary-foreground/20" : "bg-primary/10 text-primary"}`}>{badge}</span>
    ) : null}
  </button>
);

const Mini = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-xl bg-background/60 p-2">
    <div className="font-display text-lg font-bold">{value}</div>
    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
  </div>
);

export default Dashboard;
