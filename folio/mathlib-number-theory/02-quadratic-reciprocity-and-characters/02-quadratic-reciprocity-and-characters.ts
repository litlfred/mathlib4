import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Quadratic reciprocity and characters",
  label: "chap:02-quadratic-reciprocity-and-characters",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-quadratic-reciprocity-and-characters-overview", "blocks": ["02-quadratic-reciprocity-and-characters-overview"]}),
    section({"title": "The Legendre symbol and quadratic reciprocity", "label": "sec:02-quadratic-reciprocity-and-characters-reciprocity", "blocks": ["nar-reciprocity-1", "thm-euler-criterion", "prf-euler-criterion", "nar-reciprocity-2", "thm-quadratic-reciprocity", "prf-quadratic-reciprocity", "nar-reciprocity-3", "ex-reciprocity", "nar-reciprocity-4", "thm-two-supplement", "prf-two-supplement", "nar-reciprocity-5", "guide-reciprocity"]}),
    section({"title": "Characters and Gauss sums", "label": "sec:02-quadratic-reciprocity-and-characters-characters", "blocks": ["nar-characters-1", "thm-gauss-sum-square", "prf-gauss-sum-square", "nar-characters-2", "ex-gauss-sum", "nar-characters-3", "guide-characters"]}),
    section({"title": "Modules", "label": "sec:02-quadratic-reciprocity-and-characters-modules", "blocks": ["02-quadratic-reciprocity-and-characters-modules"]}),
  ],
});
