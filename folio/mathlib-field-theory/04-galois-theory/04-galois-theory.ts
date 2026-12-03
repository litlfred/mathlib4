import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Galois theory",
  label: "chap:04-galois-theory",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-galois-theory-overview", "blocks": ["04-galois-theory-overview"]}),
    section({"title": "Definitions", "label": "sec:04-galois-theory-definitions", "blocks": ["def-galois-extension"]}),
    section({"title": "Modules", "label": "sec:04-galois-theory-modules", "blocks": ["04-galois-theory-modules"]}),
  ],
});
