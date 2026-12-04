import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prime-avoidance",
  "uses": [
    "thm:prime-avoidance"
  ],
  "lean": {
    "ref": "mathlib:Ideal.subset_union_prime",
    "validation": "external"
  },
  "of": "thm:prime-avoidance"
});
