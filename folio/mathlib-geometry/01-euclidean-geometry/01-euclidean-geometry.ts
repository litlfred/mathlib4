import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Euclidean geometry",
  label: "chap:01-euclidean-geometry",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-euclidean-geometry-overview", "blocks": ["01-euclidean-geometry-overview"]}),
    section({"title": "Modules", "label": "sec:01-euclidean-geometry-modules", "blocks": ["01-euclidean-geometry-modules"]}),
  ],
});
