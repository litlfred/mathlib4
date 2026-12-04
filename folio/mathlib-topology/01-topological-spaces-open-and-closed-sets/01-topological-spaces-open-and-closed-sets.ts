import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Topological spaces, open and closed sets",
  label: "chap:01-topological-spaces-open-and-closed-sets",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-topological-spaces-open-and-closed-sets-overview", "blocks": ["01-topological-spaces-open-and-closed-sets-overview"]}),
    section({"title": "Open sets, closed sets and bases", "label": "sec:01-topological-spaces-open-and-closed-sets-open-sets", "blocks": ["nar-open-sets-1", "def-topological-space", "nar-open-sets-2", "ex-sierpinski", "nar-open-sets-3", "guide-open-sets"]}),
    section({"title": "Neighbourhoods, filters and convergence", "label": "sec:01-topological-spaces-open-and-closed-sets-nhds", "blocks": ["nar-nhds-1", "thm-open-iff-nhds", "prf-open-iff-nhds", "nar-nhds-2", "guide-nhds"]}),
    section({"title": "Specialisation, sober and spectral spaces", "label": "sec:01-topological-spaces-open-and-closed-sets-spectral", "blocks": ["guide-spectral"]}),
    section({"title": "The order topology", "label": "sec:01-topological-spaces-open-and-closed-sets-order", "blocks": ["guide-order"]}),
    section({"title": "Modules", "label": "sec:01-topological-spaces-open-and-closed-sets-modules", "blocks": ["01-topological-spaces-open-and-closed-sets-modules"]}),
  ],
});
