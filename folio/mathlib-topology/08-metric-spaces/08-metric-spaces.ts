import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Metric spaces",
  label: "chap:08-metric-spaces",
  tabLabel: "8",
  sections: [
    section({"title": "Overview", "label": "sec:08-metric-spaces-overview", "blocks": ["08-metric-spaces-overview"]}),
    section({"title": "Metric spaces and completeness", "label": "sec:08-metric-spaces-metric", "blocks": ["nar-metric-1", "def-metric-space", "nar-metric-2", "thm-heine-borel", "nar-metric-3", "ex-closed-bounded-not-compact", "nar-metric-4", "guide-metric"]}),
    section({"title": "Lipschitz maps, isometries and contractions", "label": "sec:08-metric-spaces-maps", "blocks": ["nar-maps-1", "thm-banach-fixed-point", "prf-banach-fixed-point", "nar-maps-2", "ex-dottie", "nar-maps-3", "guide-maps"]}),
    section({"title": "Polish spaces and Cantor schemes", "label": "sec:08-metric-spaces-polish", "blocks": ["guide-polish"]}),
    section({"title": "Hausdorff dimension and Gromov–Hausdorff distance", "label": "sec:08-metric-spaces-geometry", "blocks": ["guide-geometry"]}),
    section({"title": "Metrisability and dimension", "label": "sec:08-metric-spaces-metrizable", "blocks": ["nar-metrizable-1", "thm-urysohn-metrization", "nar-metrizable-2", "guide-metrizable"]}),
    section({"title": "Modules", "label": "sec:08-metric-spaces-modules", "blocks": ["08-metric-spaces-modules"]}),
  ],
});
