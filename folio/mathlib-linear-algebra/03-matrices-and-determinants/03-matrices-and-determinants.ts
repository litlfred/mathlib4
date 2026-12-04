import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Matrices and determinants",
  label: "chap:03-matrices-and-determinants",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-matrices-and-determinants-overview", "blocks": ["03-matrices-and-determinants-overview"]}),
    section({"title": "Matrices and linear maps", "label": "sec:03-matrices-and-determinants-matrices", "blocks": ["nar-matrices-1", "nar-matrices-2", "guide-matrices"]}),
    section({"title": "Determinants and invertibility", "label": "sec:03-matrices-and-determinants-determinants", "blocks": ["nar-determinants-1", "def-determinant", "nar-determinants-2", "thm-det-mul", "prf-det-mul", "nar-determinants-3", "thm-det-transpose", "prf-det-transpose", "nar-determinants-4", "thm-adjugate", "prf-adjugate", "nar-determinants-5", "ex-integer-inverse", "nar-determinants-6", "thm-vandermonde", "prf-vandermonde", "nar-determinants-7", "ex-interpolation", "nar-determinants-8", "guide-determinants"]}),
    section({"title": "Matrix groups", "label": "sec:03-matrices-and-determinants-groups", "blocks": ["nar-groups-1", "nar-groups-2", "guide-groups"]}),
    section({"title": "Modules", "label": "sec:03-matrices-and-determinants-modules", "blocks": ["03-matrices-and-determinants-modules"]}),
  ],
});
