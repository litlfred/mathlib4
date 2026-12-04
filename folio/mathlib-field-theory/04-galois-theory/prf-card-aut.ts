import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:card-aut",
  "uses": [
    "thm:card-aut"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.card_aut_eq_finrank",
    "validation": "external"
  },
  "of": "thm:card-aut"
});
