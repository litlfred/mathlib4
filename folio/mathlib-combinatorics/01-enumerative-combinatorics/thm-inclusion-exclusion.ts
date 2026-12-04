import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:inclusion-exclusion",
  "title": "Inclusion and exclusion",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.inclusion_exclusion_card_biUnion",
    "validation": "external"
  },
  "proofs": [
    "prf:inclusion-exclusion"
  ],
  "tags": [
    "key-result"
  ]
});
