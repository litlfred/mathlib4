import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Convexity and locally convex spaces",
  label: "chap:02-convexity-and-locally-convex-spaces",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-convexity-and-locally-convex-spaces-overview", "blocks": ["02-convexity-and-locally-convex-spaces-overview"]}),
    section({"title": "Convex sets, hulls and combinations", "label": "sec:02-convexity-and-locally-convex-spaces-sets", "blocks": ["guide-sets"]}),
    section({"title": "Convex functions and Jensen's inequality", "label": "sec:02-convexity-and-locally-convex-spaces-functions", "blocks": ["nar-functions-1", "thm-jensen", "prf-jensen", "nar-functions-2", "ex-am-gm-jensen", "nar-functions-3", "guide-functions"]}),
    section({"title": "Convexity meets topology and the norm", "label": "sec:02-convexity-and-locally-convex-spaces-topology", "blocks": ["guide-topology"]}),
    section({"title": "Locally convex spaces and separation", "label": "sec:02-convexity-and-locally-convex-spaces-lcs", "blocks": ["nar-lcs-1", "thm-separation", "nar-lcs-2", "guide-lcs"]}),
    section({"title": "Modules", "label": "sec:02-convexity-and-locally-convex-spaces-modules", "blocks": ["02-convexity-and-locally-convex-spaces-modules"]}),
  ],
});
