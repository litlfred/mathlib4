import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Convexity and locally convex spaces",
  label: "chap:02-convexity-and-locally-convex-spaces",
  tabLabel: "2",
  sections: [
    section({"title": "Overview", "label": "sec:02-convexity-and-locally-convex-spaces-overview", "blocks": ["02-convexity-and-locally-convex-spaces-overview"]}),
    section({"title": "Key results", "label": "sec:02-convexity-and-locally-convex-spaces-key-results", "blocks": ["thm-jensen", "prf-jensen", "thm-separation"]}),
    section({"title": "Examples", "label": "sec:02-convexity-and-locally-convex-spaces-examples", "blocks": ["ex-am-gm-jensen"]}),
    section({"title": "Modules", "label": "sec:02-convexity-and-locally-convex-spaces-modules", "blocks": ["02-convexity-and-locally-convex-spaces-modules"]}),
  ],
});
