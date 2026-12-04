import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nat-sum-nat",
  "uses": [
    "thm:nat-sum-nat"
  ],
  "lean": {
    "ref": "mathlib:Equiv.natSumNatEquivNat_apply",
    "validation": "external"
  },
  "of": "thm:nat-sum-nat"
});
