import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:tensor-dimension",
  "uses": [
    "thm:tensor-dimension"
  ],
  "lean": {
    "ref": "mathlib:Module.finrank_tensorProduct",
    "validation": "external"
  },
  "of": "thm:tensor-dimension"
});
