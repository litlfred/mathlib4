import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cantor-normal-form",
  "title": "The Cantor normal form",
  "uses": [
    "thm:ordinal-division"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.CNF.eval_coeff",
    "validation": "external"
  },
  "proofs": [
    "prf:cantor-normal-form"
  ],
  "tags": [
    "key-result"
  ]
});
