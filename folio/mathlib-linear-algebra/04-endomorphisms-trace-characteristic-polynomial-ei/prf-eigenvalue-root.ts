import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eigenvalue-root",
  "uses": [
    "thm:eigenvalue-root"
  ],
  "lean": {
    "ref": "mathlib:Module.End.hasEigenvalue_iff_isRoot_charpoly",
    "validation": "external"
  },
  "of": "thm:eigenvalue-root"
});
