import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Depth and regularity",
  label: "chap:13-depth-and-regularity",
  tabLabel: "13",
  sections: [
    section({"title": "Overview", "label": "sec:13-depth-and-regularity-overview", "blocks": ["13-depth-and-regularity-overview"]}),
    section({"title": "Regular sequences and regular local rings", "label": "sec:13-depth-and-regularity-regularity", "blocks": ["nar-regularity-1", "thm-regular-sequence-permutation", "prf-regular-sequence-permutation", "nar-regularity-2", "ex-regular-sequence", "nar-regularity-3", "thm-pid-regular", "prf-pid-regular", "nar-regularity-4", "ex-singular-point", "nar-regularity-5", "guide-regularity"]}),
    section({"title": "Modules", "label": "sec:13-depth-and-regularity-modules", "blocks": ["13-depth-and-regularity-modules"]}),
  ],
});
