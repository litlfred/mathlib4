import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Tensor, exterior and symmetric algebras",
  label: "chap:07-tensor-exterior-and-symmetric-algebras",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-tensor-exterior-and-symmetric-algebras-overview", "blocks": ["07-tensor-exterior-and-symmetric-algebras-overview"]}),
    section({"title": "Tensor, symmetric and exterior algebras", "label": "sec:07-tensor-exterior-and-symmetric-algebras-algebras", "blocks": ["nar-algebras-1", "thm-clifford-universal", "prf-clifford-universal", "nar-algebras-2", "ex-quaternions", "nar-algebras-3", "guide-algebras"]}),
    section({"title": "Alternating maps and exterior powers", "label": "sec:07-tensor-exterior-and-symmetric-algebras-exterior", "blocks": ["nar-exterior-1", "thm-exterior-power-dim", "prf-exterior-power-dim", "nar-exterior-2", "ex-determinant-top", "nar-exterior-3", "guide-exterior"]}),
    section({"title": "Modules", "label": "sec:07-tensor-exterior-and-symmetric-algebras-modules", "blocks": ["07-tensor-exterior-and-symmetric-algebras-modules"]}),
  ],
});
