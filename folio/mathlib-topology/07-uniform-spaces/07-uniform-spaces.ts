import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Uniform spaces",
  label: "chap:07-uniform-spaces",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-uniform-spaces-overview", "blocks": ["07-uniform-spaces-overview"]}),
    section({"title": "Uniform structures", "label": "sec:07-uniform-spaces-uniform", "blocks": ["nar-uniform-1", "def-uniform-space", "nar-uniform-2", "guide-uniform"]}),
    section({"title": "Cauchy filters, completeness and completion", "label": "sec:07-uniform-spaces-complete", "blocks": ["nar-complete-1", "thm-compact-iff-complete", "nar-complete-2", "guide-complete"]}),
    section({"title": "Uniform convergence and equicontinuity", "label": "sec:07-uniform-spaces-convergence", "blocks": ["nar-convergence-1", "thm-heine-cantor", "nar-convergence-2", "ex-one-over-x", "nar-convergence-3", "guide-convergence"]}),
    section({"title": "Bornologies", "label": "sec:07-uniform-spaces-bornology", "blocks": ["guide-bornology"]}),
    section({"title": "Modules", "label": "sec:07-uniform-spaces-modules", "blocks": ["07-uniform-spaces-modules"]}),
  ],
});
