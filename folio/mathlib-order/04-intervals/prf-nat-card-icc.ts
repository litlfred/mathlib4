import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nat-card-icc",
  "uses": [
    "thm:nat-card-icc"
  ],
  "lean": {
    "ref": "mathlib:Nat.card_Icc",
    "validation": "external"
  },
  "of": "thm:nat-card-icc"
});
