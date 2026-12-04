import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:monotone-convergence",
  "title": "The monotone convergence theorem",
  "uses": [
    "def:measure"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.lintegral_iSup",
    "validation": "external"
  },
  "proofs": [
    "prf:monotone-convergence"
  ],
  "tags": [
    "key-result"
  ]
});
