import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:coprime-moduli",
  "uses": [
    "thm:coprime-moduli"
  ],
  "lean": {
    "ref": "mathlib:Nat.coprime_mul_succ",
    "validation": "external"
  },
  "of": "thm:coprime-moduli"
});
