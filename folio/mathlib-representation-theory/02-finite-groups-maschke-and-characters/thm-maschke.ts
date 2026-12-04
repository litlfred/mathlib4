import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:maschke",
  "title": "Maschke’s theorem",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:MonoidAlgebra.Submodule.exists_isCompl",
    "validation": "external"
  },
  "proofs": [
    "prf:maschke"
  ],
  "tags": [
    "key-result"
  ]
});
