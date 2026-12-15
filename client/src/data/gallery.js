import { INITIAL_PROJECTS } from "./projectsData";
const themes = [
  [
    "Bastion",
    "AI security · 3rd at TechSavishkar 4.0",
    "Shield and lock",
    "#83f5d1",
  ],
  ["NyayAI", "Legal technology", "Scales of justice", "#a4acff"],
  ["MediReminder", "Healthcare", "Pill organizer", "#ffa3be"],
  ["AI", "Developer tools", "Code editor", "#89e4ff"],
  ["Banking", "Finance", "Bank", "#fecb82"],
  ["Binary", "Gaming", "Game controller", "#c493ff"],
  ["Distributed", "Infrastructure", "Chain links", "#ff966c"],
  ["Dynamic", "Data visualization", "Network graph", "#8cddff"],
  ["KisanSetu", "Agriculture", "Potted plant", "#b5fa80"],
  ["Mana", "Crop guidance", "Weather forecast", "#79cfff"],
  ["Personal", "Web design", "Computer", "#b193ff"],
  ["Result", "Automation", "Results sheet", "#ffb785"],
  ["Smart", "Logistics", "Shipping boxes", "#edb478"],
  ["Sutra", "Education", "Graduation cap", "#e4a1ff"],
];
export const gallery = themes.map(([prefix, label, model, tint]) => ({
  ...INITIAL_PROJECTS.find((p) => p.title.startsWith(prefix)),
  label,
  model,
  tint,
}));
