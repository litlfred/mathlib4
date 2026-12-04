import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Actions",
  label: "chap:03-actions",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-actions-overview", "blocks": ["03-actions-overview"]}),
    section({"title": "Group and monoid actions", "label": "sec:03-actions-actions", "blocks": ["nar-actions-1", "def-mul-action", "nar-actions-2", "lem-smul-smul", "nar-actions-3", "ex-square", "nar-actions-4", "guide-actions"]}),
    section({"title": "Pointwise operations on sets", "label": "sec:03-actions-pointwise", "blocks": ["guide-pointwise"]}),
    section({"title": "Modules", "label": "sec:03-actions-modules", "blocks": ["03-actions-modules"]}),
  ],
});
