import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prime-reciprocals",
  "uses": [
    "thm:prime-reciprocals"
  ],
  "lean": {
    "ref": "mathlib:not_summable_one_div_on_primes",
    "validation": "external"
  },
  "of": "thm:prime-reciprocals"
});
