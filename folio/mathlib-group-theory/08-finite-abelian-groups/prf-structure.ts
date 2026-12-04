import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:structure",
  "uses": [
    "thm:structure"
  ],
  "lean": {
    "ref": "mathlib:AddCommGroup.equiv_directSum_zmod_of_finite",
    "validation": "external"
  },
  "of": "thm:structure"
});
