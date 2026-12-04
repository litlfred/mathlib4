import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Normed groups, spaces and algebras",
  label: "chap:01-normed-groups-spaces-and-algebras",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-normed-groups-spaces-and-algebras-overview", "blocks": ["01-normed-groups-spaces-and-algebras-overview"]}),
    section({"title": "Normed groups: distance from an algebraic structure", "label": "sec:01-normed-groups-spaces-and-algebras-groups", "blocks": ["nar-groups-1", "thm-triangle", "nar-groups-2", "guide-groups"]}),
    section({"title": "Normed rings and fields, valuations and absolute values", "label": "sec:01-normed-groups-spaces-and-algebras-fields", "blocks": ["guide-fields"]}),
    section({"title": "Normed spaces, Banach spaces and duals", "label": "sec:01-normed-groups-spaces-and-algebras-spaces", "blocks": ["nar-spaces-1", "def-normed-space", "nar-spaces-2", "ex-three-norms", "nar-spaces-3", "thm-hahn-banach", "nar-spaces-4", "guide-spaces"]}),
    section({"title": "Bounded linear operators", "label": "sec:01-normed-groups-spaces-and-algebras-operators", "blocks": ["nar-operators-1", "thm-open-mapping", "nar-operators-2", "thm-banach-steinhaus", "nar-operators-3", "guide-operators"]}),
    section({"title": "Sequence spaces and $L^p$-type products", "label": "sec:01-normed-groups-spaces-and-algebras-lp", "blocks": ["guide-lp"]}),
    section({"title": "Banach algebras, the spectrum and the exponential", "label": "sec:01-normed-groups-spaces-and-algebras-algebras", "blocks": ["guide-algebras"]}),
    section({"title": "Normed affine spaces", "label": "sec:01-normed-groups-spaces-and-algebras-affine", "blocks": ["guide-affine"]}),
    section({"title": "The scalar fields: $\\mathbb R$, $\\mathbb C$ and RCLike", "label": "sec:01-normed-groups-spaces-and-algebras-scalars", "blocks": ["guide-scalars"]}),
    section({"title": "Matrices as normed and ordered objects", "label": "sec:01-normed-groups-spaces-and-algebras-matrices", "blocks": ["guide-matrices"]}),
    section({"title": "Modules", "label": "sec:01-normed-groups-spaces-and-algebras-modules", "blocks": ["01-normed-groups-spaces-and-algebras-modules"]}),
  ],
});
