import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cantor",
  "title": "Cantor's theorem",
  "uses": [
    "def:cardinal"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.cantor",
    "validation": "external"
  },
  "proofs": [
    "prf:cantor"
  ],
  "tags": [
    "key-result"
  ]
});
