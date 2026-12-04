import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nat-sum-nat",
  "title": "Two copies of the natural numbers",
  "uses": [
    "def:equiv"
  ],
  "lean": {
    "ref": "mathlib:Equiv.natSumNatEquivNat_apply",
    "validation": "external"
  },
  "proofs": [
    "prf:nat-sum-nat"
  ],
  "tags": [
    "key-result"
  ]
});
