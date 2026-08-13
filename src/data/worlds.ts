import builder from "@/assets/world-builder.jpg";
import space from "@/assets/world-space.jpg";
import medical from "@/assets/world-medical.jpg";
import code from "@/assets/world-code.jpg";
import business from "@/assets/world-business.jpg";
import ai from "@/assets/world-ai.jpg";
import explorer from "@/assets/world-explorer.jpg";
import history from "@/assets/world-history.jpg";
import cooking from "@/assets/world-cooking.jpg";
import nature from "@/assets/world-nature.jpg";

export type World = {
  slug: string;
  name: string;
  tag: string;
  tagline: string;
  description: string;
  skills: string[];
  missions: string[];
  image: string;
  ageRange: string;
  accent: "blue" | "violet" | "cyan" | "gold";
};

export const worlds: World[] = [
  {
    slug: "builder-island",
    name: "Builder Island",
    tag: "Engineering",
    tagline: "Build it. Test it. Break it. Build it better.",
    description:
      "A floating archipelago of cranes, materials and impossible structures. Players design bridges, towers and machines that must survive real physics — every successful build is a lesson in load, leverage and logic.",
    skills: ["Structural logic", "Materials", "Geometry", "Systems thinking"],
    missions: ["Raise the Skybridge", "Storm-proof the Foundry", "Gear Puzzle: Tower Lift"],
    image: builder,
    ageRange: "7–14",
    accent: "gold",
  },
  {
    slug: "space-academy",
    name: "Space Academy",
    tag: "Astronomy & Physics",
    tagline: "Leave the ground. Learn the universe.",
    description:
      "Cadets calculate thrust, plot orbits and survive low-gravity trials across an orbital training station. Rockets only fly when the physics is right.",
    skills: ["Gravity & orbits", "Force and thrust", "Astronomy", "Measurement"],
    missions: ["Orbit Insertion Trial", "Fuel Budget Run", "Deep Field Survey"],
    image: space,
    ageRange: "8–15",
    accent: "blue",
  },
  {
    slug: "medical-city",
    name: "Medical City",
    tag: "Health Science",
    tagline: "Every second counts. Every choice teaches.",
    description:
      "A holographic city where players diagnose, stabilise and study the human body through age-appropriate emergency simulations and anatomy expeditions.",
    skills: ["Anatomy", "First aid basics", "Biology", "Calm decision-making"],
    missions: ["Response Unit: Night Shift", "Inside the Heart", "Nutrition Lab"],
    image: medical,
    ageRange: "9–16",
    accent: "cyan",
  },
  {
    slug: "code-district",
    name: "Code District",
    tag: "Programming & AI",
    tagline: "Write the rules of the city.",
    description:
      "A neon megacity powered by the players' own scripts. Automate drones, patch security doors and command AI agents using visual blocks that graduate into real code.",
    skills: ["Logic & loops", "Debugging", "AI concepts", "Cyber safety"],
    missions: ["Drone Delivery Grid", "Firewall Breach Drill", "Teach Your Agent"],
    image: code,
    ageRange: "7–16",
    accent: "violet",
  },
  {
    slug: "business-empire",
    name: "Business Empire",
    tag: "Economics",
    tagline: "Turn one idea into a skyline.",
    description:
      "Players launch shops, price products, manage supply routes and read live demand charts. No gambling loops — only decisions, consequences and strategy.",
    skills: ["Money sense", "Supply chains", "Pricing", "Negotiation"],
    missions: ["First Storefront", "Cargo Route Crisis", "Scale to Ten Cities"],
    image: business,
    ageRange: "9–16",
    accent: "gold",
  },
  {
    slug: "ai-lab",
    name: "AI Laboratory",
    tag: "Robotics & AI",
    tagline: "Teach a machine to think with you.",
    description:
      "Assemble robots, train behaviours, and watch models learn from the examples players give them. Machine learning becomes something you can hold and steer.",
    skills: ["Training data", "Automation", "Pattern recognition", "AI ethics basics"],
    missions: ["Assemble Unit-07", "Train the Sorter", "Bias Detective"],
    image: ai,
    ageRange: "9–16",
    accent: "violet",
  },
  {
    slug: "world-explorer",
    name: "World Explorer",
    tag: "Geography & Language",
    tagline: "One hundred cultures. One giant globe.",
    description:
      "A holographic planet hall where players travel continents, decode languages, trade with regions and learn the geography of a real, connected world.",
    skills: ["Geography", "Languages", "Cultures", "Map reading"],
    missions: ["The Silk Route Run", "Language Keys: Level 1", "Climate Zones Hunt"],
    image: explorer,
    ageRange: "6–14",
    accent: "cyan",
  },
  {
    slug: "history",
    name: "History Worlds",
    tag: "History",
    tagline: "Step inside the moment it happened.",
    description:
      "Living historical civilisations rebuilt as playable missions — trade in ancient markets, engineer aqueducts, and see how the past shaped the present.",
    skills: ["Timelines", "Civilisations", "Cause & effect", "Storytelling"],
    missions: ["Aqueduct of Aurelia", "The Great Library", "Voyage of the Cartographers"],
    image: history,
    ageRange: "8–15",
    accent: "gold",
  },
  {
    slug: "cooking-kingdom",
    name: "Cooking Kingdom",
    tag: "Nutrition & Food Science",
    tagline: "Measure. Mix. Master.",
    description:
      "A copper-and-spice kingdom where recipes are equations. Players scale ratios, balance nutrition and discover the chemistry behind heat, dough and flavour.",
    skills: ["Fractions & ratios", "Nutrition", "Food chemistry", "World cuisine"],
    missions: ["Feast for Forty", "The Fermentation Vault", "Balance the Plate"],
    image: cooking,
    ageRange: "6–13",
    accent: "gold",
  },
  {
    slug: "nature-survival",
    name: "Nature Survival",
    tag: "Environmental Science",
    tagline: "Read the land. Survive the season.",
    description:
      "Bioluminescent jungles, shifting weather and fragile ecosystems. Players farm, filter water, track climate patterns and keep an entire biome alive.",
    skills: ["Ecosystems", "Climate", "Farming cycles", "Resourcefulness"],
    missions: ["Monsoon Protocol", "Rebuild the Reef", "Seed Vault Expedition"],
    image: nature,
    ageRange: "7–15",
    accent: "cyan",
  },
];

export const worldBySlug = (slug: string) => worlds.find((w) => w.slug === slug);

export const accentVar: Record<World["accent"], string> = {
  blue: "var(--primary)",
  violet: "var(--violet)",
  cyan: "var(--cyan)",
  gold: "var(--gold)",
};
