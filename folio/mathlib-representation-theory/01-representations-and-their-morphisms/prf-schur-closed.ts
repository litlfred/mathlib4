import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:schur-closed",
  "uses": [
    "thm:schur-closed"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.algebraMap_intertwiningMap_bijective_of_isAlgClosed",
    "validation": "external"
  },
  "of": "thm:schur-closed"
});
