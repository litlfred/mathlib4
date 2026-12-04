import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Elliptic curves",
  label: "chap:07-elliptic-curves",
  tabLabel: "7",
  sections: [
    section({"title": "Overview", "label": "sec:07-elliptic-curves-overview", "blocks": ["07-elliptic-curves-overview"]}),
    section({"title": "Weierstrass equations and the $j$-invariant", "label": "sec:07-elliptic-curves-weierstrass", "blocks": ["nar-weierstrass-1", "def-weierstrass-curve", "nar-weierstrass-2", "thm-j-invariant-change", "prf-j-invariant-change", "nar-weierstrass-3", "thm-j-classifies", "prf-j-classifies", "nar-weierstrass-4", "ex-twists", "nar-weierstrass-5", "thm-j-surjective", "prf-j-surjective", "nar-weierstrass-6", "guide-weierstrass"]}),
    section({"title": "Points and the group law", "label": "sec:07-elliptic-curves-points", "blocks": ["nar-points-1", "thm-group-law", "prf-group-law", "nar-points-2", "ex-curve-y2", "nar-points-3", "guide-points"]}),
    section({"title": "Modules", "label": "sec:07-elliptic-curves-modules", "blocks": ["07-elliptic-curves-modules"]}),
  ],
});
