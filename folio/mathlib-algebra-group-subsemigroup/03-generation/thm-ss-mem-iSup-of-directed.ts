import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ss-mem-isup-of-directed",
  "title": "Supremum of a directed family",
  "uses": [
    "def:ss-subsemigroup"
  ],
  "lean": {
    "ref": "mathlib:Subsemigroup.mem_iSup_of_directed",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
