import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:dihedral-card",
  "uses": [
    "thm:dihedral-card"
  ],
  "lean": {
    "ref": "mathlib:DihedralGroup.card",
    "validation": "external"
  },
  "of": "thm:dihedral-card"
});
