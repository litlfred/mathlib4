import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nat-card-icc",
  "title": "Counting integers in an interval",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.card_Icc",
    "validation": "external"
  },
  "proofs": [
    "prf:nat-card-icc"
  ],
  "tags": [
    "key-result"
  ]
});
