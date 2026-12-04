import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:brownian-scaling",
  "title": "Brownian scaling",
  "uses": [
    "thm:brownian-characterisation"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsBrownianReal.smul",
    "validation": "external"
  },
  "proofs": [
    "prf:brownian-scaling"
  ]
});
