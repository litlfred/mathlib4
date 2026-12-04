import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:left-right-homotopy",
  "uses": [
    "thm:left-right-homotopy"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.leftHomotopyRel_iff_rightHomotopyRel",
    "validation": "external"
  },
  "of": "thm:left-right-homotopy"
});
