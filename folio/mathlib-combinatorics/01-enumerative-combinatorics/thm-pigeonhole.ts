import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pigeonhole",
  "title": "The pigeonhole principle",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.exists_lt_card_fiber_of_mul_lt_card_of_maps_to",
    "validation": "external"
  },
  "proofs": [
    "prf:pigeonhole"
  ],
  "tags": [
    "key-result"
  ]
});
