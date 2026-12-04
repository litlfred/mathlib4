import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Topological dynamics",
  label: "chap:01-topological-dynamics",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-topological-dynamics-overview", "blocks": ["01-topological-dynamics-overview"]}),
    section({"title": "Fixed points, periodic points and Newton's method", "label": "sec:01-topological-dynamics-fixed-periodic", "blocks": ["nar-fixed-periodic-1", "def-periodic-point", "nar-fixed-periodic-2", "thm-minimal-period-dvd", "prf-minimal-period-dvd", "nar-fixed-periodic-3", "ex-doubling-periodic", "nar-fixed-periodic-4", "thm-fixed-limit", "prf-fixed-limit", "nar-fixed-periodic-5", "thm-newton-nilpotent", "prf-newton-nilpotent", "nar-fixed-periodic-6", "guide-fixed-periodic"]}),
    section({"title": "Orbits, flows and limit sets", "label": "sec:01-topological-dynamics-orbits", "blocks": ["nar-orbits-1", "thm-omega-nonempty", "prf-omega-nonempty", "nar-orbits-2", "guide-orbits"]}),
    section({"title": "Circle maps and symbolic dynamics", "label": "sec:01-topological-dynamics-circle", "blocks": ["nar-circle-1", "thm-translation-number", "prf-translation-number", "nar-circle-2", "ex-rotation-number", "nar-circle-3", "guide-circle"]}),
    section({"title": "Topological entropy", "label": "sec:01-topological-dynamics-entropy", "blocks": ["nar-entropy-1", "guide-entropy"]}),
    section({"title": "Modules", "label": "sec:01-topological-dynamics-modules", "blocks": ["01-topological-dynamics-modules"]}),
  ],
});
