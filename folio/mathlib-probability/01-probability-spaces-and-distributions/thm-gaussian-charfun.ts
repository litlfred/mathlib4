import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gaussian-charfun",
  "title": "The characteristic function of a Gaussian",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.charFun_gaussianReal",
    "validation": "external"
  },
  "proofs": [
    "prf:gaussian-charfun"
  ],
  "tags": [
    "key-result"
  ]
});
