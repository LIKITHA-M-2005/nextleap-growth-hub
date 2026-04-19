export type OpportunityType = "Job" | "Internship" | "Event" | "Course";

export interface Opportunity {
  id: string;
  title: string;
  org: string;
  type: OpportunityType;
  location: string;
  tags: string[];
  posted: string;
}

export const opportunities: Opportunity[] = [
  { id: "1", title: "Frontend Developer Intern", org: "Lumen Labs", type: "Internship", location: "Remote", tags: ["React", "TypeScript", "Tailwind"], posted: "2d ago" },
  { id: "2", title: "Free Python for Beginners Bootcamp", org: "CodeCamp", type: "Course", location: "Online", tags: ["Python", "Beginner"], posted: "1d ago" },
  { id: "3", title: "National Hackathon 2026", org: "DevSprint", type: "Event", location: "Bengaluru", tags: ["Hackathon", "Prizes"], posted: "5h ago" },
  { id: "4", title: "Junior UI/UX Designer", org: "Pixelhouse", type: "Job", location: "Hybrid · Mumbai", tags: ["Figma", "Design"], posted: "3d ago" },
  { id: "5", title: "Intro to Machine Learning", org: "OpenLearn", type: "Course", location: "Online", tags: ["ML", "Python"], posted: "1w ago" },
  { id: "6", title: "Content Writing Internship", org: "StoryFly", type: "Internship", location: "Remote", tags: ["Writing", "SEO"], posted: "4d ago" },
];

export interface Peer {
  id: string;
  name: string;
  role: string;
  skills: string[];
  initials: string;
}

export const peers: Peer[] = [
  { id: "p1", name: "Aarav Singh", role: "CS Student · 2nd year", skills: ["React", "Node.js"], initials: "AS" },
  { id: "p2", name: "Maya Patel", role: "Designer · Self-taught", skills: ["Figma", "UI/UX"], initials: "MP" },
  { id: "p3", name: "Liam Chen", role: "High School · Coder", skills: ["Python", "ML"], initials: "LC" },
  { id: "p4", name: "Zara Khan", role: "Bootcamp Grad", skills: ["Java", "Spring"], initials: "ZK" },
];
