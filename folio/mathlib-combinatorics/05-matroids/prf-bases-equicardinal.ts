import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bases-equicardinal",
  "uses": [
    "thm:bases-equicardinal"
  ],
  "lean": {
    "ref": "mathlib:Matroid.IsBase.encard_eq_encard_of_isBase",
    "validation": "external"
  },
  "of": "thm:bases-equicardinal"
});
