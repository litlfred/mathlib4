import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Real and extended real numbers",
  label: "chap:08-real-and-extended-real-numbers",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-real-and-extended-real-numbers-overview", "blocks": ["08-real-and-extended-real-numbers-overview"]}),
    section({"title": "The real numbers", "label": "sec:08-real-and-extended-real-numbers-reals", "blocks": ["nar-reals-1", "def-real", "nar-reals-2", "thm-real-complete", "prf-real-complete", "nar-reals-3", "ex-sqrt2-sup", "nar-reals-4", "thm-real-ring-hom", "prf-real-ring-hom", "nar-reals-5", "thm-card-real", "prf-card-real", "nar-reals-6", "guide-reals"]}),
    section({"title": "Nonnegative and extended reals", "label": "sec:08-real-and-extended-real-numbers-extended", "blocks": ["nar-extended-1", "def-ennreal", "nar-extended-2", "thm-ennreal-mul-top", "prf-ennreal-mul-top", "nar-extended-3", "ex-measure-infinity", "nar-extended-4", "def-ereal", "nar-extended-5", "guide-extended"]}),
    section({"title": "Modules", "label": "sec:08-real-and-extended-real-numbers-modules", "blocks": ["08-real-and-extended-real-numbers-modules"]}),
  ],
});
