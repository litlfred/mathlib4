import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Generated subsemigroups",
  label: "chap:ss-generation",
  tabLabel: "3",
  sections: [
    section({"title": "The lattice of subsemigroups", "label": "sec:ss-lattice", "blocks": ["ss-lat-1", "def-ss-closure", "ss-lat-2", "thm-ss-closure-induction", "prf-ss-closure-induction", "ss-lat-3"]}),
    section({"title": "Membership criteria", "label": "sec:ss-membership", "blocks": ["ss-mem-1", "thm-ss-mem-iSup-of-directed", "prf-ss-mem-iSup-of-directed", "ss-mem-2"]}),
  ],
});
