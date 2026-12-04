import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:brownian-characterisation",
  "title": "Brownian motion as a Gaussian process",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsGaussianProcess.isPreBrownianReal_of_covariance",
    "validation": "external"
  },
  "proofs": [
    "prf:brownian-characterisation"
  ],
  "tags": [
    "key-result"
  ]
});
