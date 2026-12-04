import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lefschetz",
  "uses": [
    "thm:lefschetz"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Field.ACF_zero_realize_iff_infinite_ACF_prime_realize",
    "validation": "external"
  },
  "of": "thm:lefschetz"
});
