import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cone-tensor",
  "uses": [
    "thm:cone-tensor"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.minTensorProduct_le_maxTensorProduct",
    "validation": "external"
  },
  "of": "thm:cone-tensor"
});
