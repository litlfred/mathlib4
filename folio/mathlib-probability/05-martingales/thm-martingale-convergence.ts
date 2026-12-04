import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:martingale-convergence",
  "title": "Doob's martingale convergence theorem",
  "uses": [
    "def:martingale"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.Submartingale.ae_tendsto_limitProcess",
    "validation": "external"
  },
  "proofs": [
    "prf:martingale-convergence"
  ],
  "tags": [
    "key-result"
  ]
});
