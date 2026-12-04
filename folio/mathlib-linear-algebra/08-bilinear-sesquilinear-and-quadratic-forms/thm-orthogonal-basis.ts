import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:orthogonal-basis",
  "title": "Symmetric bilinear forms have orthogonal bases",
  "uses": [
    "def:quadratic-form"
  ],
  "lean": {
    "ref": "mathlib:LinearMap.BilinForm.exists_orthogonal_basis",
    "validation": "external"
  },
  "proofs": [
    "prf:orthogonal-basis"
  ],
  "tags": [
    "key-result"
  ]
});
