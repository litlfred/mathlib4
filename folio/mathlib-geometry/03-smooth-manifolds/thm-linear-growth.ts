import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:linear-growth",
  "title": "Infinite groups grow at least linearly",
  "uses": [
    "thm:word-metric"
  ],
  "lean": {
    "ref": "mathlib:Finset.add_one_le_card_pow",
    "validation": "external"
  },
  "proofs": [
    "prf:linear-growth"
  ],
  "tags": [
    "key-result"
  ]
});
