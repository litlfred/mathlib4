import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eigenvalue-exists",
  "uses": [
    "thm:eigenvalue-exists"
  ],
  "lean": {
    "ref": "mathlib:Module.End.exists_eigenvalue",
    "validation": "external"
  },
  "of": "thm:eigenvalue-exists"
});
