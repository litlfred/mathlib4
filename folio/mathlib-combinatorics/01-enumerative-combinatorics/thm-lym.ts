import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lym",
  "title": "The LYM inequality and Sperner’s theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.lubell_yamamoto_meshalkin_inequality_sum_inv_choose",
    "validation": "external"
  },
  "proofs": [
    "prf:lym"
  ],
  "tags": [
    "key-result"
  ]
});
