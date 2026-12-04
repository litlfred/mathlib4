import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:separable-degree-tower",
  "uses": [
    "thm:separable-degree-tower"
  ],
  "lean": {
    "ref": "mathlib:Field.finSepDegree_mul_finSepDegree_of_isAlgebraic",
    "validation": "external"
  },
  "of": "thm:separable-degree-tower"
});
