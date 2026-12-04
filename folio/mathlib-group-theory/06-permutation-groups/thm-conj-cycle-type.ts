import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:conj-cycle-type",
  "title": "Conjugacy classes are determined by cycle type",
  "uses": [
    "thm:sign-swap"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.isConj_iff_cycleType_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:conj-cycle-type"
  ],
  "tags": [
    "key-result"
  ]
});
