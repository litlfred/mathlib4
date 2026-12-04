import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:double-counting",
  "uses": [
    "thm:double-counting"
  ],
  "lean": {
    "ref": "mathlib:Finset.sum_card_bipartiteAbove_eq_sum_card_bipartiteBelow",
    "validation": "external"
  },
  "of": "thm:double-counting"
});
