import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:separable-degree-eq",
  "uses": [
    "thm:separable-degree-eq"
  ],
  "lean": {
    "ref": "mathlib:Field.finSepDegree_eq_finrank_iff",
    "validation": "external"
  },
  "of": "thm:separable-degree-eq"
});
