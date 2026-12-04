import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fubini",
  "title": "Fubini's theorem",
  "uses": [
    "thm:tonelli",
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral_prod",
    "validation": "external"
  },
  "proofs": [
    "prf:fubini"
  ],
  "tags": [
    "key-result"
  ]
});
