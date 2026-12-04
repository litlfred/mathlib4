import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "The category of topological spaces",
  label: "chap:15-the-category-of-topological-spaces",
  tabLabel: "15",
  sections: [
    section({"title": "Overview", "label": "sec:15-the-category-of-topological-spaces-overview", "blocks": ["15-the-category-of-topological-spaces-overview"]}),
    section({"title": "The category Top", "label": "sec:15-the-category-of-topological-spaces-topcat", "blocks": ["guide-topcat"]}),
    section({"title": "Compact Hausdorff and profinite spaces", "label": "sec:15-the-category-of-topological-spaces-compact-hausdorff", "blocks": ["guide-compact-hausdorff"]}),
    section({"title": "Modules", "label": "sec:15-the-category-of-topological-spaces-modules", "blocks": ["15-the-category-of-topological-spaces-modules"]}),
  ],
});
