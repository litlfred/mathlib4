import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nullstellensatz",
  "uses": [
    "thm:nullstellensatz"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.vanishingIdeal_zeroLocus_eq_radical",
    "validation": "external"
  },
  "of": "thm:nullstellensatz"
});
