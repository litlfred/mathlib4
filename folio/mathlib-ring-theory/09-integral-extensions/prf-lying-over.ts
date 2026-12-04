import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lying-over",
  "uses": [
    "thm:lying-over"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_ideal_over_prime_of_isIntegral",
    "validation": "external"
  },
  "of": "thm:lying-over"
});
