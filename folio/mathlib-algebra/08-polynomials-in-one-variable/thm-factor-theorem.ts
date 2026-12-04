import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:factor-theorem",
  "title": "The factor theorem",
  "uses": [
    "def:polynomial",
    "thm:division-monic"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.dvd_iff_isRoot",
    "validation": "external"
  },
  "proofs": [
    "prf:factor-theorem"
  ],
  "tags": [
    "key-result"
  ]
});
