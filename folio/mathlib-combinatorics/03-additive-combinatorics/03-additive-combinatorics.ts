import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Additive combinatorics",
  label: "chap:03-additive-combinatorics",
  tabLabel: "3",
  sections: [
    section({"title": "Overview", "label": "sec:03-additive-combinatorics-overview", "blocks": ["03-additive-combinatorics-overview"]}),
    section({"title": "Sumsets and their structure", "label": "sec:03-additive-combinatorics-sumsets", "blocks": ["nar-sumsets-1", "thm-ruzsa-triangle", "prf-ruzsa-triangle", "nar-sumsets-2", "thm-pluennecke", "prf-pluennecke", "nar-sumsets-3", "ex-small-doubling", "nar-sumsets-4", "guide-sumsets"]}),
    section({"title": "Sumsets in cyclic groups and zero sums", "label": "sec:03-additive-combinatorics-zero-sums", "blocks": ["nar-zero-sums-1", "thm-cauchy-davenport", "prf-cauchy-davenport", "nar-zero-sums-2", "ex-cauchy-davenport-sharp", "nar-zero-sums-3", "thm-egz", "prf-egz", "nar-zero-sums-4", "ex-egz-sharp", "nar-zero-sums-5", "guide-zero-sums"]}),
    section({"title": "Arithmetic progressions and corners", "label": "sec:03-additive-combinatorics-progressions", "blocks": ["nar-progressions-1", "def-three-ap-free", "nar-progressions-2", "thm-roth", "prf-roth", "nar-progressions-3", "ex-3ap-free-small", "nar-progressions-4", "thm-behrend", "prf-behrend", "nar-progressions-5", "guide-progressions"]}),
    section({"title": "Modules", "label": "sec:03-additive-combinatorics-modules", "blocks": ["03-additive-combinatorics-modules"]}),
  ],
});
