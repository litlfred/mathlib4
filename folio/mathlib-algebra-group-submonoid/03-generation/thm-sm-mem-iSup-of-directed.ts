import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sm-mem-isup-of-directed",
  "title": "Supremum of a directed family",
  "uses": [
    "def:sm-submonoid"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.mem_iSup_of_directed",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
