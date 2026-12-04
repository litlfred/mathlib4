import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gaussian-charfun",
  "uses": [
    "thm:gaussian-charfun"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.charFun_gaussianReal",
    "validation": "external"
  },
  "of": "thm:gaussian-charfun"
});
