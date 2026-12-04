import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:brownian-scaling",
  "uses": [
    "thm:brownian-scaling"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IsBrownianReal.smul",
    "validation": "external"
  },
  "of": "thm:brownian-scaling"
});
