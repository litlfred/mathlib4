import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cauchy",
  "uses": [
    "thm:cauchy"
  ],
  "lean": {
    "ref": "mathlib:exists_prime_orderOf_dvd_card",
    "validation": "external"
  },
  "of": "thm:cauchy"
});
