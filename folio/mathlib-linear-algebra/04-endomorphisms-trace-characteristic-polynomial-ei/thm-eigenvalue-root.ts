import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eigenvalue-root",
  "title": "Eigenvalues are roots of the characteristic polynomial",
  "uses": [
    "def:char-poly",
    "thm:adjugate"
  ],
  "lean": {
    "ref": "mathlib:Module.End.hasEigenvalue_iff_isRoot_charpoly",
    "validation": "external"
  },
  "proofs": [
    "prf:eigenvalue-root"
  ],
  "tags": [
    "key-result"
  ]
});
