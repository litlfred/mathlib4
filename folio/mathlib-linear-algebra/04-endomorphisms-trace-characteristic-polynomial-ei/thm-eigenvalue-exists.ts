import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eigenvalue-exists",
  "title": "Endomorphisms over algebraically closed fields have eigenvalues",
  "uses": [
    "thm:eigenvalue-root"
  ],
  "lean": {
    "ref": "mathlib:Module.End.exists_eigenvalue",
    "validation": "external"
  },
  "proofs": [
    "prf:eigenvalue-exists"
  ],
  "tags": [
    "key-result"
  ]
});
