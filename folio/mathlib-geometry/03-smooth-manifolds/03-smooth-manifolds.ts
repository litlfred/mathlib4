import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Smooth manifolds",
  label: "chap:03-smooth-manifolds",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-smooth-manifolds-overview", "blocks": ["03-smooth-manifolds-overview"]}),
    section({"title": "Definitions", "label": "sec:03-smooth-manifolds-definitions", "blocks": ["def-charted-space", "def-smooth-manifold"]}),
    section({"title": "Modules", "label": "sec:03-smooth-manifolds-modules", "blocks": ["03-smooth-manifolds-modules"]}),
  ],
});
