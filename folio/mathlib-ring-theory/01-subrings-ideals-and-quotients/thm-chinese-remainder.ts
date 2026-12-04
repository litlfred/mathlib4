import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chinese-remainder",
  "title": "The Chinese remainder theorem",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:Ideal.quotientInfRingEquivPiQuotient",
    "validation": "external"
  },
  "proofs": [
    "prf:chinese-remainder"
  ],
  "tags": [
    "key-result"
  ]
});
