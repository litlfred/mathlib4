import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:singular-adjunction",
  "title": "Geometric realisation and the singular simplicial set",
  "uses": [
    "def:simplicial-set"
  ],
  "lean": {
    "ref": "mathlib:sSetTopAdj",
    "validation": "external"
  },
  "proofs": [
    "prf:singular-adjunction"
  ],
  "tags": [
    "key-result"
  ]
});
