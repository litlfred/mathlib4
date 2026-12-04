import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:realizer-mem",
  "title": "Membership through a realizer",
  "uses": [
    "def:filter-realizer"
  ],
  "lean": {
    "ref": "mathlib:Filter.Realizer.mem_sets",
    "validation": "external"
  },
  "proofs": [
    "prf:realizer-mem"
  ],
  "tags": [
    "key-result"
  ]
});
