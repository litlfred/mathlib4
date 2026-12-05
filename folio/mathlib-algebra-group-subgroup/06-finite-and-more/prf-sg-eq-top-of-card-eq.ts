import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sg-eq-top-of-card-eq",
  "uses": [
    "lem:sg-eq-top-of-card-eq"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.eq_top_of_card_eq",
    "validation": "external"
  },
  "of": "lem:sg-eq-top-of-card-eq"
});
