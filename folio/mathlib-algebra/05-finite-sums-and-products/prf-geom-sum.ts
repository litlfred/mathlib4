import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:geom-sum",
  "uses": [
    "thm:geom-sum"
  ],
  "lean": {
    "ref": "mathlib:geom_sum_eq",
    "validation": "external"
  },
  "of": "thm:geom-sum"
});
