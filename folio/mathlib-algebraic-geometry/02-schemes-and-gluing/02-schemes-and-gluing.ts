import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Schemes and gluing",
  label: "chap:02-schemes-and-gluing",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-schemes-and-gluing-overview", "blocks": ["02-schemes-and-gluing-overview"]}),
    section({"title": "Schemes, open immersions and gluing", "label": "sec:02-schemes-and-gluing-gluing", "blocks": ["nar-gluing-1", "def-scheme", "nar-gluing-2", "def-glue-data", "nar-gluing-3", "ex-projective-line", "nar-gluing-4", "thm-affine-basis", "prf-affine-basis", "nar-gluing-5", "guide-gluing"]}),
    section({"title": "Fibre products, fibres and limits", "label": "sec:02-schemes-and-gluing-limits", "blocks": ["nar-limits-1", "thm-spec-z-terminal", "prf-spec-z-terminal", "nar-limits-2", "thm-pullbacks", "prf-pullbacks", "nar-limits-3", "ex-fibre-product", "nar-limits-4", "thm-fiber", "prf-fiber", "nar-limits-5", "guide-limits"]}),
    section({"title": "Modules", "label": "sec:02-schemes-and-gluing-modules", "blocks": ["02-schemes-and-gluing-modules"]}),
  ],
});
