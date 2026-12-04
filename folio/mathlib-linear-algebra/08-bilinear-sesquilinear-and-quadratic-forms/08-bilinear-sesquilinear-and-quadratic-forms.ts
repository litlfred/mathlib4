import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Bilinear, sesquilinear and quadratic forms",
  label: "chap:08-bilinear-sesquilinear-and-quadratic-forms",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-bilinear-sesquilinear-and-quadratic-forms-overview", "blocks": ["08-bilinear-sesquilinear-and-quadratic-forms-overview"]}),
    section({"title": "Bilinear and sesquilinear forms", "label": "sec:08-bilinear-sesquilinear-and-quadratic-forms-bilinear", "blocks": ["nar-bilinear-1", "nar-bilinear-2", "guide-bilinear"]}),
    section({"title": "Quadratic forms and their classification", "label": "sec:08-bilinear-sesquilinear-and-quadratic-forms-quadratic", "blocks": ["nar-quadratic-1", "def-quadratic-form", "nar-quadratic-2", "thm-orthogonal-basis", "prf-orthogonal-basis", "nar-quadratic-3", "thm-weighted-squares", "prf-weighted-squares", "nar-quadratic-4", "ex-conics", "nar-quadratic-5", "thm-sylvester", "prf-sylvester", "nar-quadratic-6", "thm-inertia", "prf-inertia", "nar-quadratic-7", "ex-minkowski", "nar-quadratic-8", "guide-quadratic"]}),
    section({"title": "Clifford algebras and spin groups", "label": "sec:08-bilinear-sesquilinear-and-quadratic-forms-clifford", "blocks": ["nar-clifford-1", "nar-clifford-2", "guide-clifford"]}),
    section({"title": "Modules", "label": "sec:08-bilinear-sesquilinear-and-quadratic-forms-modules", "blocks": ["08-bilinear-sesquilinear-and-quadratic-forms-modules"]}),
  ],
});
