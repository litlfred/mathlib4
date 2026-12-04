import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:theta-functional-equation",
  "title": "The functional equation of the theta function",
  "uses": [],
  "lean": {
    "ref": "mathlib:jacobiTheta_S_smul",
    "validation": "external"
  },
  "proofs": [
    "prf:theta-functional-equation"
  ],
  "tags": [
    "key-result"
  ]
});
