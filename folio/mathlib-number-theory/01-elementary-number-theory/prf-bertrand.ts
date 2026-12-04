import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bertrand",
  "uses": [
    "thm:bertrand"
  ],
  "lean": {
    "ref": "mathlib:Nat.exists_prime_lt_and_le_two_mul",
    "validation": "external"
  },
  "of": "thm:bertrand"
});
