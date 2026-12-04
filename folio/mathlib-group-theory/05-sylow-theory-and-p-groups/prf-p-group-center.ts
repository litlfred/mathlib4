import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:p-group-center",
  "uses": [
    "thm:p-group-center"
  ],
  "lean": {
    "ref": "mathlib:IsPGroup.center_nontrivial",
    "validation": "external"
  },
  "of": "thm:p-group-center"
});
