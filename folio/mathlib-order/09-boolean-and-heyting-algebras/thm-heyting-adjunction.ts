import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:heyting-adjunction",
  "title": "Implication is right adjoint to meet",
  "uses": [
    "def:boolean-algebra"
  ],
  "lean": {
    "ref": "mathlib:le_himp_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:heyting-adjunction"
  ],
  "tags": [
    "key-result"
  ]
});
