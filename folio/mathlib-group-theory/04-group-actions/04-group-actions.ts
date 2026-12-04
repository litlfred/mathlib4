import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Group actions",
  label: "chap:04-group-actions",
  tabLabel: "4",
  sections: [
    section({"title": "Overview", "label": "sec:04-group-actions-overview", "blocks": ["04-group-actions-overview"]}),
    section({"title": "Actions, orbits and stabilisers", "label": "sec:04-group-actions-actions", "blocks": ["nar-actions-1", "thm-orbit-stabilizer", "nar-actions-2", "ex-cube", "nar-actions-3", "thm-burnside", "nar-actions-4", "ex-necklaces", "nar-actions-5", "thm-class-equation", "nar-actions-6", "guide-actions"]}),
    section({"title": "Equivariant maps and sub-actions", "label": "sec:04-group-actions-equivariant", "blocks": ["nar-equivariant-1", "guide-equivariant"]}),
    section({"title": "Transitivity, primitivity and simplicity criteria", "label": "sec:04-group-actions-primitive", "blocks": ["nar-primitive-1", "guide-primitive"]}),
    section({"title": "Modules", "label": "sec:04-group-actions-modules", "blocks": ["04-group-actions-modules"]}),
  ],
});
