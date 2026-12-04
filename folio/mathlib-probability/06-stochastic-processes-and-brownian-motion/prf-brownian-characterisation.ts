import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:brownian-characterisation",
  "uses": [
    "thm:brownian-characterisation"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsGaussianProcess.isPreBrownianReal_of_covariance",
    "validation": "external"
  },
  "of": "thm:brownian-characterisation"
});
