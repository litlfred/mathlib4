import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:encard-union",
  "uses": [
    "thm:encard-union"
  ],
  "lean": {
    "ref": "mathlib:Set.encard_union_add_encard_inter",
    "validation": "external"
  },
  "of": "thm:encard-union"
});
