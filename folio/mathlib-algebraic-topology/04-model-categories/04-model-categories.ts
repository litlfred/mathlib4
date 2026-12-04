import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Model categories",
  label: "chap:04-model-categories",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-model-categories-overview", "blocks": ["04-model-categories-overview"]}),
    section({"title": "The axioms and their consequences", "label": "sec:04-model-categories-axioms", "blocks": ["nar-axioms-1", "def-model-category", "nar-axioms-2", "thm-joyal-trick", "prf-joyal-trick", "nar-axioms-3", "ex-opposite", "nar-axioms-4", "ex-over", "nar-axioms-5", "thm-ken-brown", "prf-ken-brown", "nar-axioms-6", "guide-axioms"]}),
    section({"title": "Homotopies and the homotopy category", "label": "sec:04-model-categories-homotopy", "blocks": ["nar-homotopy-1", "thm-left-right-homotopy", "prf-left-right-homotopy", "nar-homotopy-2", "thm-whitehead", "prf-whitehead", "nar-homotopy-3", "thm-fundamental-lemma", "prf-fundamental-lemma", "nar-homotopy-4", "ex-chain-complexes", "nar-homotopy-5", "guide-homotopy"]}),
    section({"title": "Cell complexes and Reedy categories", "label": "sec:04-model-categories-cells-reedy", "blocks": ["nar-cells-reedy-1", "thm-reedy", "prf-reedy", "nar-cells-reedy-2", "guide-cells-reedy"]}),
    section({"title": "Modules", "label": "sec:04-model-categories-modules", "blocks": ["04-model-categories-modules"]}),
  ],
});
