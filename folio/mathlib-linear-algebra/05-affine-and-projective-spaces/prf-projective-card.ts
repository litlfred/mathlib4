import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:projective-card",
  "uses": [
    "thm:projective-card"
  ],
  "lean": {
    "ref": "mathlib:Projectivization.card_of_finrank",
    "validation": "external"
  },
  "of": "thm:projective-card"
});
