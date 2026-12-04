import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Convex geometry",
  label: "chap:02-convex-geometry",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-convex-geometry-overview", "blocks": ["02-convex-geometry-overview"]}),
    section({"title": "Convex spaces, hulls and simplices", "label": "sec:02-convex-geometry-convex-spaces", "blocks": ["nar-convex-spaces-1", "def-convex-space", "nar-convex-spaces-2", "ex-probability-convex", "nar-convex-spaces-3", "thm-convex-hull", "prf-convex-hull", "nar-convex-spaces-4", "thm-simplex-compact", "prf-simplex-compact", "nar-convex-spaces-5", "thm-simplex-path-connected", "prf-simplex-path-connected", "nar-convex-spaces-6", "thm-convex-contractible", "prf-convex-contractible", "nar-convex-spaces-7", "guide-convex-spaces"]}),
    section({"title": "Convex cones and duality", "label": "sec:02-convex-geometry-cones", "blocks": ["nar-cones-1", "def-cone-face", "nar-cones-2", "thm-face-extreme", "prf-face-extreme", "nar-cones-3", "ex-orthant", "nar-cones-4", "thm-dual-dual", "prf-dual-dual", "nar-cones-5", "thm-dual-dual-fg", "prf-dual-dual-fg", "nar-cones-6", "thm-cone-tensor", "prf-cone-tensor", "nar-cones-7", "ex-psd-cone", "nar-cones-8", "guide-cones"]}),
    section({"title": "Modules", "label": "sec:02-convex-geometry-modules", "blocks": ["02-convex-geometry-modules"]}),
  ],
});
