import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:quadratic-reciprocity",
  "title": "Quadratic reciprocity",
  "uses": [
    "def:legendre-symbol"
  ],
  "lean": {
    "ref": "mathlib:legendreSym.quadratic_reciprocity",
    "validation": "external"
  },
  "proofs": [
    "prf:quadratic-reciprocity"
  ],
  "tags": [
    "key-result"
  ]
});
