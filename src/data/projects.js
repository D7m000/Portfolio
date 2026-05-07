import teamManagerPreview from "../assets/projects/team-manager.jpg";
import logisticsExcellencePreview from "../assets/projects/logistics-excellence.jpg";
import expenseTrackerPreview from "../assets/projects/expense-tracker.jpg";
import cremaCornerPreview from "../assets/projects/crema-corner.jpg";

export const projects = [
  {
    id: "team-manager",
    title: "Team Manager",
    category: "Productivity",
    preview: teamManagerPreview,
    liveDemo: "https://team-manager-d7m.netlify.app",
    gradient: "from-[#755cff] to-[#14b8a6]",
    tags: ["React", "Dashboard", "Team workflow"],
  },
  {
    id: "logistics-excellence",
    title: "Logistics Excellence",
    category: "Logistics",
    preview: logisticsExcellencePreview,
    liveDemo: "https://logistics-excellence.netlify.app/login",
    gradient: "from-[#0f766e] to-[#f59e0b]",
    tags: ["Operations", "Auth flow", "Business tools"],
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Finance",
    preview: expenseTrackerPreview,
    liveDemo: "https://expense-tracker-d7m.netlify.app",
    gradient: "from-[#2563eb] to-[#22c55e]",
    tags: ["React", "Data UI", "Personal finance"],
  },
  {
    id: "crema-corner",
    title: "Crema Corner",
    category: "E-commerce",
    preview: cremaCornerPreview,
    liveDemo: "https://crema-corner.netlify.app",
    gradient: "from-[#b45309] to-[#ef4444]",
    tags: ["Landing page", "Brand UI", "Responsive"],
  },
];
