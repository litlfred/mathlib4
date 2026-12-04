import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mul-inv-rev",
  "uses": [
    "thm:mul-inv-rev"
  ],
  "lean": {
    "ref": "mathlib:mul_inv_rev",
    "validation": "external"
  },
  "of": "thm:mul-inv-rev"
});
