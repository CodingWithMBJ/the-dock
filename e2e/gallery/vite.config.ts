import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "gallery-test-fixtures",
    enforce: "pre",
    transform(code, id) {
      if (!id.split("?")[0].endsWith("/src/features/projects/data/projects.ts")) return;
      return code + `\nconst fixtureImage = (label: string) => ({ src: "/__gallery-fixtures/" + label + ".svg", alt: label, caption: label });
for (const project of projects) {
  project.image = undefined;
  project.screenshots = project.id === "maj-general-maintenance" ? [fixtureImage("Home"), fixtureImage("Services"), fixtureImage("Contact")] : project.id === "the-dock" ? [fixtureImage("Dock")] : project.id === "e-commerce" ? [fixtureImage("Broken")] : [];
}\n`;
    },
  }],
});
