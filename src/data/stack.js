// Technologies, grouped. "id" is what projects refer to.
// Only tools that appear in real projects or that Aratoluwada listed himself.

export const stackGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { id: "html", name: "HTML" },
      { id: "css", name: "CSS" },
      { id: "js", name: "JavaScript" },
      { id: "react", name: "React" },
      { id: "bootstrap", name: "Bootstrap" },
    ],
  },
  {
    id: "engineering",
    label: "Programming and engineering",
    items: [
      { id: "cpp", name: "C++" },
      { id: "arduino", name: "Arduino" },
      { id: "esp32", name: "ESP32" },
      { id: "mqtt", name: "HiveMQ (MQTT)" },
    ],
  },
  {
    id: "tools",
    label: "Tools and platforms",
    items: [
      { id: "git", name: "Git" },
      { id: "github", name: "GitHub" },
      { id: "vite", name: "Vite" },
      { id: "firebase", name: "Firebase" },
    ],
  },
  {
    id: "design",
    label: "Engineering and design",
    items: [
      { id: "autocad", name: "AutoCAD" },
      { id: "onshape", name: "Onshape" },
      { id: "fritzing", name: "Fritzing" },
      { id: "cirkit", name: "Cirkit Designer" },
    ],
  },
];

export const techById = Object.fromEntries(
  stackGroups.flatMap((g) => g.items.map((t) => [t.id, t]))
);
