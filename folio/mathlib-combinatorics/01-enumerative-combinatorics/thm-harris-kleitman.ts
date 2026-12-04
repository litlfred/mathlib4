import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:harris-kleitman",
  "title": "The Harris–Kleitman inequality",
  "uses": [],
  "lean": {
    "ref": "mathlib:IsLowerSet.le_card_inter_finset",
    "validation": "external"
  },
  "proofs": [
    "prf:harris-kleitman"
  ],
  "tags": [
    "key-result"
  ]
});
