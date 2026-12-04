import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:multiset-coe",
  "title": "Multisets are lists up to permutation",
  "uses": [
    "thm:perm-count",
    "def:multiset"
  ],
  "lean": {
    "ref": "mathlib:Multiset.coe_eq_coe",
    "validation": "external"
  },
  "proofs": [
    "prf:multiset-coe"
  ],
  "tags": [
    "key-result"
  ]
});
