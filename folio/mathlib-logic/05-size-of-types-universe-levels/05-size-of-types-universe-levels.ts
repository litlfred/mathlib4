import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Size of types (universe levels)",
  label: "chap:05-size-of-types-universe-levels",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-size-of-types-universe-levels-overview", "blocks": ["05-size-of-types-universe-levels-overview"]}),
    section({"title": "Small types and their closure properties", "label": "sec:05-size-of-types-universe-levels-smallness", "blocks": ["nar-smallness-1", "thm-small-injective", "nar-smallness-2", "ex-shrink-sets", "nar-smallness-3", "thm-small-list", "nar-smallness-4", "thm-type-not-small", "nar-smallness-5", "ex-girard", "nar-smallness-6", "guide-smallness"]}),
    section({"title": "Modules", "label": "sec:05-size-of-types-universe-levels-modules", "blocks": ["05-size-of-types-universe-levels-modules"]}),
  ],
});
