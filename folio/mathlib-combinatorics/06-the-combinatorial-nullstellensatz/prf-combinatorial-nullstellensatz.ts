import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:combinatorial-nullstellensatz",
  "uses": [
    "thm:combinatorial-nullstellensatz"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.combinatorial_nullstellensatz_exists_eval_ne_zero",
    "validation": "external"
  },
  "of": "thm:combinatorial-nullstellensatz"
});
