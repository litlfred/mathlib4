import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:left-right-homotopy",
  "title": "Left and right homotopy agree",
  "uses": [
    "def:model-category"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.leftHomotopyRel_iff_rightHomotopyRel",
    "validation": "external"
  },
  "proofs": [
    "prf:left-right-homotopy"
  ],
  "tags": [
    "key-result"
  ]
});
