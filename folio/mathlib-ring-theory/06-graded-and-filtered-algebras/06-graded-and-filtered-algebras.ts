import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Graded and filtered algebras",
  label: "chap:06-graded-and-filtered-algebras",
  tabLabel: "6",
  sections: [
    section({"title": "Overview", "label": "sec:06-graded-and-filtered-algebras-overview", "blocks": ["06-graded-and-filtered-algebras-overview"]}),
    section({"title": "Graded and filtered algebras", "label": "sec:06-graded-and-filtered-algebras-graded", "blocks": ["nar-graded-1", "guide-graded"]}),
    section({"title": "Adic topology and completion", "label": "sec:06-graded-and-filtered-algebras-adic", "blocks": ["nar-adic-1", "thm-artin-rees", "prf-artin-rees", "nar-adic-2", "thm-krull-intersection", "prf-krull-intersection", "nar-adic-3", "ex-krull-intersection", "nar-adic-4", "thm-complete-henselian", "prf-complete-henselian", "nar-adic-5", "ex-hensel-p-adic", "nar-adic-6", "guide-adic"]}),
    section({"title": "Modules", "label": "sec:06-graded-and-filtered-algebras-modules", "blocks": ["06-graded-and-filtered-algebras-modules"]}),
  ],
});
