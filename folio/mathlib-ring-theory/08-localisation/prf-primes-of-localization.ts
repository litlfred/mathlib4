import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:primes-of-localization",
  "uses": [
    "thm:primes-of-localization"
  ],
  "lean": {
    "ref": "mathlib:IsLocalization.orderIsoOfPrime",
    "validation": "external"
  },
  "of": "thm:primes-of-localization"
});
