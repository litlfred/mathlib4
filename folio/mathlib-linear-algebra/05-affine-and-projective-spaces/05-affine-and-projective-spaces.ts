import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Affine and projective spaces",
  label: "chap:05-affine-and-projective-spaces",
  tabLabel: "5",
  sections: [
    section({"title": "Overview", "label": "sec:05-affine-and-projective-spaces-overview", "blocks": ["05-affine-and-projective-spaces-overview"]}),
    section({"title": "Affine spaces", "label": "sec:05-affine-and-projective-spaces-affine", "blocks": ["nar-affine-1", "thm-affine-independence", "prf-affine-independence", "nar-affine-2", "ex-triangle", "nar-affine-3", "guide-affine"]}),
    section({"title": "Projective spaces and orientations", "label": "sec:05-affine-and-projective-spaces-projective", "blocks": ["nar-projective-1", "thm-projective-card", "prf-projective-card", "nar-projective-2", "ex-fano", "nar-projective-3", "guide-projective"]}),
    section({"title": "Modules", "label": "sec:05-affine-and-projective-spaces-modules", "blocks": ["05-affine-and-projective-spaces-modules"]}),
  ],
});
