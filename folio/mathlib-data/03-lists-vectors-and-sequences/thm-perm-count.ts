import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:perm-count",
  "title": "Permutation by counting",
  "uses": [
    "def:list-perm"
  ],
  "lean": {
    "ref": "mathlib:List.perm_iff_count",
    "validation": "external"
  },
  "proofs": [
    "prf:perm-count"
  ],
  "tags": [
    "key-result"
  ]
});
