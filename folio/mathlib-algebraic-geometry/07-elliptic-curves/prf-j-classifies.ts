import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:j-classifies",
  "uses": [
    "thm:j-classifies"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.exists_variableChange_of_j_eq",
    "validation": "external"
  },
  "of": "thm:j-classifies"
});
