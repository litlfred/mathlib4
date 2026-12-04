import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sites, sheaves and topoi",
  label: "chap:09-sites-sheaves-and-topoi",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-sites-sheaves-and-topoi-overview", "blocks": ["09-sites-sheaves-and-topoi-overview"]}),
    section({"title": "Key results", "label": "sec:09-sites-sheaves-and-topoi-key-results", "blocks": ["thm-sheafification"]}),
    section({"title": "Examples", "label": "sec:09-sites-sheaves-and-topoi-examples", "blocks": ["ex-constant-presheaf"]}),
    section({"title": "How the modules fit together", "label": "sec:09-sites-sheaves-and-topoi-guide", "blocks": ["guide-sites", "guide-sheaves", "guide-functoriality", "guide-cohomology", "guide-fibred", "guide-galois"]}),
    section({"title": "Modules", "label": "sec:09-sites-sheaves-and-topoi-modules", "blocks": ["09-sites-sheaves-and-topoi-modules"]}),
  ],
});
