import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pi-lambda",
  "title": "Dynkin's $\\pi$-$\\lambda$ theorem",
  "uses": [
    "def:measurable-space"
  ],
  "lean": {
    "ref": "mathlib:MeasurableSpace.induction_on_inter",
    "validation": "external"
  },
  "proofs": [
    "prf:pi-lambda"
  ],
  "tags": [
    "key-result"
  ]
});
