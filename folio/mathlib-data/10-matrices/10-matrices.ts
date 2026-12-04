import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Matrices",
  label: "chap:10-matrices",
  tabLabel: "10",
  sections: [
    section({"title": "Overview", "label": "sec:10-matrices-overview", "blocks": ["10-matrices-overview"]}),
    section({"title": "The algebra of matrices", "label": "sec:10-matrices-algebra", "blocks": ["nar-algebra-1", "def-matrix", "nar-algebra-2", "thm-matrix-mul-assoc", "prf-matrix-mul-assoc", "nar-algebra-3", "ex-rotations", "nar-algebra-4", "thm-transpose-mul", "prf-transpose-mul", "nar-algebra-5", "thm-diagonal-mul", "prf-diagonal-mul", "nar-algebra-6", "guide-algebra"]}),
    section({"title": "Block and dependent matrices", "label": "sec:10-matrices-blocks", "blocks": ["nar-blocks-1", "thm-block-mul", "prf-block-mul", "nar-blocks-2", "ex-block-triangular", "nar-blocks-3", "guide-blocks"]}),
    section({"title": "Modules", "label": "sec:10-matrices-modules", "blocks": ["10-matrices-modules"]}),
  ],
});
