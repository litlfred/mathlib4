import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Modular forms",
  label: "chap:07-modular-forms",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-modular-forms-overview", "blocks": ["07-modular-forms-overview"]}),
    section({"title": "The modular group and its actions", "label": "sec:07-modular-forms-modular-group", "blocks": ["nar-modular-group-1", "guide-modular-group"]}),
    section({"title": "Modular forms and cusp forms", "label": "sec:07-modular-forms-forms", "blocks": ["nar-forms-1", "thm-weight-zero", "prf-weight-zero", "nar-forms-2", "guide-forms"]}),
    section({"title": "Eisenstein series", "label": "sec:07-modular-forms-eisenstein", "blocks": ["nar-eisenstein-1", "thm-eisenstein-modular", "prf-eisenstein-modular", "nar-eisenstein-2", "ex-eisenstein-q-expansion", "nar-eisenstein-3", "guide-eisenstein"]}),
    section({"title": "Theta functions", "label": "sec:07-modular-forms-theta", "blocks": ["nar-theta-1", "thm-theta-functional-equation", "prf-theta-functional-equation", "nar-theta-2", "ex-theta-squares", "nar-theta-3", "guide-theta"]}),
    section({"title": "Modules", "label": "sec:07-modular-forms-modules", "blocks": ["07-modular-forms-modules"]}),
  ],
});
