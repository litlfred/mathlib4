import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Condensed sets and their basic properties",
  label: "chap:01-condensed-sets-and-their-basic-properties",
  tabLabel: "1",
  sections: [
    section({"title": "Overview", "label": "sec:01-condensed-sets-and-their-basic-properties-overview", "blocks": ["01-condensed-sets-and-their-basic-properties-overview"]}),
    section({"title": "Condensed objects and the sheaf condition", "label": "sec:01-condensed-sets-and-their-basic-properties-site", "blocks": ["nar-site-1", "def-condensed", "nar-site-2", "thm-stonean-equivalence", "prf-stonean-equivalence", "nar-site-3", "guide-site"]}),
    section({"title": "Topological spaces as condensed sets", "label": "sec:01-condensed-sets-and-their-basic-properties-spaces", "blocks": ["nar-spaces-1", "thm-compactly-generated", "prf-compactly-generated", "nar-spaces-2", "ex-real-line", "nar-spaces-3", "guide-spaces"]}),
    section({"title": "Discrete condensed sets", "label": "sec:01-condensed-sets-and-their-basic-properties-discrete", "blocks": ["nar-discrete-1", "thm-discrete-tfae", "prf-discrete-tfae", "nar-discrete-2", "guide-discrete"]}),
    section({"title": "Epimorphisms and exactness", "label": "sec:01-condensed-sets-and-their-basic-properties-exactness", "blocks": ["nar-exactness-1", "thm-epi-stonean", "prf-epi-stonean", "nar-exactness-2", "guide-exactness"]}),
    section({"title": "Modules", "label": "sec:01-condensed-sets-and-their-basic-properties-modules", "blocks": ["01-condensed-sets-and-their-basic-properties-modules"]}),
  ],
});
