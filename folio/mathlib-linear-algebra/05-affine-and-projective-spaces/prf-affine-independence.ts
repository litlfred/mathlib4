import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:affine-independence",
  "uses": [
    "thm:affine-independence"
  ],
  "lean": {
    "ref": "mathlib:affineIndependent_iff_linearIndependent_vsub",
    "validation": "external"
  },
  "of": "thm:affine-independence"
});
