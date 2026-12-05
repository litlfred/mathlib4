import { chapter, section } from "../../schema/builders";

export default chapter({
  title: "Generated submonoids",
  label: "chap:sm-generation",
  tabLabel: "3",
  sections: [
    section({"title": "The lattice of submonoids", "label": "sec:sm-lattice", "blocks": ["sm-lat-1", "def-sm-closure", "sm-lat-2", "thm-sm-closure-induction", "prf-sm-closure-induction", "sm-lat-3"]}),
    section({"title": "Membership criteria", "label": "sec:sm-membership", "blocks": ["sm-mem-1", "thm-sm-mem-iSup-of-directed", "prf-sm-mem-iSup-of-directed", "sm-mem-2"]}),
  ],
});
