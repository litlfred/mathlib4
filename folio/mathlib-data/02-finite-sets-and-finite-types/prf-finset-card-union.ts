import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finset-card-union",
  "uses": [
    "thm:finset-card-union"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_union_add_card_inter",
    "validation": "external"
  },
  "of": "thm:finset-card-union"
});
