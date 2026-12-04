import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The fundamental groupoid",
  label: "chap:01-the-fundamental-groupoid",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-the-fundamental-groupoid-overview", "blocks": ["01-the-fundamental-groupoid-overview"]}),
    section({"title": "Paths, homotopy classes and the groupoid", "label": "sec:01-the-fundamental-groupoid-groupoid", "blocks": ["nar-groupoid-1", "def-fundamental-groupoid", "nar-groupoid-2", "thm-path-assoc", "prf-path-assoc", "nar-groupoid-3", "thm-change-of-basepoint", "prf-change-of-basepoint", "nar-groupoid-4", "guide-groupoid"]}),
    section({"title": "Functoriality and homotopy invariance", "label": "sec:01-the-fundamental-groupoid-functoriality", "blocks": ["nar-functoriality-1", "thm-homotopic-maps", "prf-homotopic-maps", "nar-functoriality-2", "thm-homotopy-equivalence", "prf-homotopy-equivalence", "nar-functoriality-3", "thm-product", "prf-product", "nar-functoriality-4", "ex-torus", "nar-functoriality-5", "guide-functoriality"]}),
    section({"title": "Simply connected spaces", "label": "sec:01-the-fundamental-groupoid-simply-connected", "blocks": ["nar-simply-connected-1", "def-simply-connected", "nar-simply-connected-2", "thm-simply-connected-iff", "prf-simply-connected-iff", "nar-simply-connected-3", "thm-contractible", "prf-contractible", "nar-simply-connected-4", "ex-convex", "nar-simply-connected-5", "ex-circle", "nar-simply-connected-6", "guide-simply-connected"]}),
    section({"title": "Modules", "label": "sec:01-the-fundamental-groupoid-modules", "blocks": ["01-the-fundamental-groupoid-modules"]}),
  ],
});
