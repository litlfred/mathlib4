import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-powerset",
  "title": "The number of subsets",
  "uses": [
    "def:finset"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_powerset",
    "validation": "external"
  },
  "proofs": [
    "prf:card-powerset"
  ],
  "tags": [
    "key-result"
  ]
});
