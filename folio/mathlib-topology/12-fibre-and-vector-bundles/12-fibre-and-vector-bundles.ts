import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Fibre and vector bundles",
  label: "chap:12-fibre-and-vector-bundles",
  tabLabel: "12",
  sections: [
    section({"title": "Overview", "label": "sec:12-fibre-and-vector-bundles-overview", "blocks": ["12-fibre-and-vector-bundles-overview"]}),
    section({"title": "Fibre bundles", "label": "sec:12-fibre-and-vector-bundles-fibre", "blocks": ["guide-fibre"]}),
    section({"title": "Vector bundles", "label": "sec:12-fibre-and-vector-bundles-vector", "blocks": ["guide-vector"]}),
    section({"title": "Modules", "label": "sec:12-fibre-and-vector-bundles-modules", "blocks": ["12-fibre-and-vector-bundles-modules"]}),
  ],
});
