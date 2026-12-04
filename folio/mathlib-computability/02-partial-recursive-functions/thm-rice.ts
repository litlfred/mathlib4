import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rice",
  "title": "Rice’s theorem",
  "uses": [
    "thm:fixed-point"
  ],
  "lean": {
    "ref": "mathlib:ComputablePred.rice",
    "validation": "external"
  },
  "proofs": [
    "prf:rice"
  ],
  "tags": [
    "key-result"
  ]
});
