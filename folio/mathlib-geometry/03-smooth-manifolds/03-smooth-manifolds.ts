import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Smooth manifolds",
  label: "chap:03-smooth-manifolds",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-smooth-manifolds-overview", "blocks": ["03-smooth-manifolds-overview"]}),
    section({"title": "Charts, models and manifolds", "label": "sec:03-smooth-manifolds-charts", "blocks": ["nar-charts-1", "def-charted-space", "nar-charts-2", "def-smooth-manifold", "nar-charts-3", "thm-sphere-manifold", "prf-sphere-manifold", "nar-charts-4", "ex-circle", "nar-charts-5", "thm-manifold-metrizable", "prf-manifold-metrizable", "nar-charts-6", "guide-charts"]}),
    section({"title": "Smooth maps, derivatives and partitions of unity", "label": "sec:03-smooth-manifolds-calculus", "blocks": ["nar-calculus-1", "thm-chain-rule", "prf-chain-rule", "nar-calculus-2", "thm-partition-of-unity", "prf-partition-of-unity", "nar-calculus-3", "thm-whitney", "prf-whitney", "nar-calculus-4", "guide-calculus"]}),
    section({"title": "Vector bundles, vector fields and flows", "label": "sec:03-smooth-manifolds-bundles", "blocks": ["nar-bundles-1", "thm-integral-curve-exists", "prf-integral-curve-exists", "nar-bundles-2", "thm-integral-curve-unique", "prf-integral-curve-unique", "nar-bundles-3", "ex-rotation-flow", "nar-bundles-4", "thm-jacobi", "prf-jacobi", "nar-bundles-5", "guide-bundles"]}),
    section({"title": "Lie groups", "label": "sec:03-smooth-manifolds-lie-groups", "blocks": ["nar-lie-groups-1", "thm-lie-group-inverse", "prf-lie-group-inverse", "nar-lie-groups-2", "ex-gl-lie-group", "nar-lie-groups-3", "guide-lie-groups"]}),
    section({"title": "Word metrics and growth of groups", "label": "sec:03-smooth-manifolds-growth", "blocks": ["nar-growth-1", "thm-word-metric", "prf-word-metric", "nar-growth-2", "thm-linear-growth", "prf-linear-growth", "nar-growth-3", "ex-free-group-growth", "nar-growth-4", "guide-growth"]}),
    section({"title": "Diffeology", "label": "sec:03-smooth-manifolds-diffeology", "blocks": ["nar-diffeology-1", "def-diffeological-space", "nar-diffeology-2", "thm-d-topology", "prf-d-topology", "nar-diffeology-3", "guide-diffeology"]}),
    section({"title": "Modules", "label": "sec:03-smooth-manifolds-modules", "blocks": ["03-smooth-manifolds-modules"]}),
  ],
});
