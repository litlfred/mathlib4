import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:index-mul",
  "uses": [
    "thm:index-mul"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.relIndex_mul_index",
    "validation": "external"
  },
  "of": "thm:index-mul"
});
