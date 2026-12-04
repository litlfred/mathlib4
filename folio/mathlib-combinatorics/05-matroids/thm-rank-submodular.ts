import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rank-submodular",
  "title": "The rank function is submodular",
  "uses": [
    "def:matroid"
  ],
  "lean": {
    "ref": "mathlib:Matroid.eRk_inter_add_eRk_union_le",
    "validation": "external"
  },
  "proofs": [
    "prf:rank-submodular"
  ],
  "tags": [
    "key-result"
  ]
});
