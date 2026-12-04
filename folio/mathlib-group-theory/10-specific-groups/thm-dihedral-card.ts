import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dihedral-card",
  "title": "The order of the dihedral group",
  "uses": [
    "thm:lagrange"
  ],
  "lean": {
    "ref": "mathlib:DihedralGroup.card",
    "validation": "external"
  },
  "proofs": [
    "prf:dihedral-card"
  ],
  "tags": [
    "key-result"
  ]
});
