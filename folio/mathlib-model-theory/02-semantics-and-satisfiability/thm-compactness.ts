import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compactness",
  "title": "The compactness theorem",
  "uses": [
    "def:theory",
    "thm:los"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Theory.isSatisfiable_iff_isFinitelySatisfiable",
    "validation": "external"
  },
  "proofs": [
    "prf:compactness"
  ],
  "tags": [
    "key-result"
  ]
});
