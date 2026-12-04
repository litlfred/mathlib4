import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:maschke",
  "uses": [
    "thm:maschke"
  ],
  "lean": {
    "ref": "mathlib:MonoidAlgebra.Submodule.exists_isCompl",
    "validation": "external"
  },
  "of": "thm:maschke"
});
