import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:walk-count",
  "uses": [
    "thm:walk-count"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.adjMatrix_pow_apply_eq_card_walk",
    "validation": "external"
  },
  "of": "thm:walk-count"
});
