import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hall",
  "title": "Hall’s marriage theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.all_card_le_biUnion_card_iff_exists_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:hall"
  ],
  "tags": [
    "key-result"
  ]
});
