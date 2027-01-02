import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:sg-eq-top-of-card-eq",
  "title": "Subgroups of full size",
  "uses": [
    "def:sg-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.eq_top_of_card_eq",
    "validation": "external"
  }
});
