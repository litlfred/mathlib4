import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pigeonhole",
  "title": "The pigeonhole principle",
  "uses": [
    "def:finset"
  ],
  "lean": {
    "ref": "mathlib:Finset.exists_ne_map_eq_of_card_lt_of_maps_to",
    "validation": "external"
  },
  "proofs": [
    "prf:pigeonhole"
  ],
  "tags": [
    "key-result"
  ]
});
