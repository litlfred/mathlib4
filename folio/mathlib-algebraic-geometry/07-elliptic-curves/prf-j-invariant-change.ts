import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:j-invariant-change",
  "uses": [
    "thm:j-invariant-change"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.variableChange_j",
    "validation": "external"
  },
  "of": "thm:j-invariant-change"
});
