import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finset-card-union",
  "title": "Inclusion and exclusion for finite sets",
  "uses": [
    "def:finset"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_union_add_card_inter",
    "validation": "external"
  },
  "proofs": [
    "prf:finset-card-union"
  ],
  "tags": [
    "key-result"
  ]
});
