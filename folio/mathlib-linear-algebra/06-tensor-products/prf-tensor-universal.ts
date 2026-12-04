import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tensor-universal",
  "uses": [
    "thm:tensor-universal"
  ],
  "lean": {
    "ref": "mathlib:TensorProduct.lift.tmul",
    "validation": "external"
  },
  "of": "thm:tensor-universal"
});
