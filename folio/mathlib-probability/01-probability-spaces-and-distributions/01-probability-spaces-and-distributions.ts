import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Probability spaces and distributions",
  label: "chap:01-probability-spaces-and-distributions",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-probability-spaces-and-distributions-overview", "blocks": ["01-probability-spaces-and-distributions-overview"]}),
    section({"title": "Probability spaces, laws and conditional probability", "label": "sec:01-probability-spaces-and-distributions-foundations", "blocks": ["nar-foundations-1", "thm-bayes", "prf-bayes", "nar-foundations-2", "ex-two-children", "nar-foundations-3", "guide-foundations"]}),
    section({"title": "The standard distributions", "label": "sec:01-probability-spaces-and-distributions-distributions", "blocks": ["nar-distributions-1", "thm-gaussian-charfun", "prf-gaussian-charfun", "nar-distributions-2", "thm-poisson-limit", "prf-poisson-limit", "nar-distributions-3", "thm-fernique", "nar-distributions-4", "guide-distributions"]}),
    section({"title": "Modules", "label": "sec:01-probability-spaces-and-distributions-modules", "blocks": ["01-probability-spaces-and-distributions-modules"]}),
  ],
});
