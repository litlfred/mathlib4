import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:glaisher",
  "uses": [
    "thm:glaisher"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partition.card_odds_eq_card_distincts",
    "validation": "external"
  },
  "of": "thm:glaisher"
});
