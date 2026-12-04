import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Sites, sheaves and topoi",
  label: "chap:09-sites-sheaves-and-topoi",
  tabLabel: "9",
  sections: [
    section({"title": "Overview", "label": "sec:09-sites-sheaves-and-topoi-overview", "blocks": ["09-sites-sheaves-and-topoi-overview"]}),
    section({"title": "Sieves, Grothendieck topologies and sites", "label": "sec:09-sites-sheaves-and-topoi-sites", "blocks": ["guide-sites"]}),
    section({"title": "Sheaves and sheafification", "label": "sec:09-sites-sheaves-and-topoi-sheaves", "blocks": ["nar-sheaves-1", "thm-sheafification", "nar-sheaves-2", "ex-constant-presheaf", "nar-sheaves-3", "guide-sheaves"]}),
    section({"title": "Morphisms of sites", "label": "sec:09-sites-sheaves-and-topoi-functoriality", "blocks": ["guide-functoriality"]}),
    section({"title": "Points, descent, hypercovers and cohomology", "label": "sec:09-sites-sheaves-and-topoi-cohomology", "blocks": ["guide-cohomology"]}),
    section({"title": "Fibred categories and stacks", "label": "sec:09-sites-sheaves-and-topoi-fibred", "blocks": ["guide-fibred"]}),
    section({"title": "Galois categories", "label": "sec:09-sites-sheaves-and-topoi-galois", "blocks": ["guide-galois"]}),
    section({"title": "Modules", "label": "sec:09-sites-sheaves-and-topoi-modules", "blocks": ["09-sites-sheaves-and-topoi-modules"]}),
  ],
});
