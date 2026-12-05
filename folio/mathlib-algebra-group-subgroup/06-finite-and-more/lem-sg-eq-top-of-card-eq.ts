import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:sg-eq-top-of-card-eq",
  "title": "A subgroup as large as the group",
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.eq_top_of_card_eq",
    "validation": "external"
  }
});
