import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:clifford-universal",
  "uses": [
    "thm:clifford-universal"
  ],
  "lean": {
    "ref": "mathlib:CliffordAlgebra.lift_ι_apply",
    "validation": "external"
  },
  "of": "thm:clifford-universal"
});
