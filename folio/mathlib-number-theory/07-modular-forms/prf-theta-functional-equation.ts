import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:theta-functional-equation",
  "uses": [
    "thm:theta-functional-equation"
  ],
  "lean": {
    "ref": "mathlib:jacobiTheta_S_smul",
    "validation": "external"
  },
  "of": "thm:theta-functional-equation"
});
