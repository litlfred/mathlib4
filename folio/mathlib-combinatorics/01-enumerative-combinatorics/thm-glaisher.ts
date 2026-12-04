import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:glaisher",
  "title": "Glaisher’s theorem on partitions",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.Partition.card_odds_eq_card_distincts",
    "validation": "external"
  },
  "proofs": [
    "prf:glaisher"
  ],
  "tags": [
    "key-result"
  ]
});
