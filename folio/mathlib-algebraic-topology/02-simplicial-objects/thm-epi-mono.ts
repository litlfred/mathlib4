import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:epi-mono",
  "title": "Epimorphisms and monomorphisms of the simplex category",
  "uses": [
    "def:simplicial-object"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.epi_iff_surjective",
    "validation": "external"
  },
  "proofs": [
    "prf:epi-mono"
  ],
  "tags": [
    "key-result"
  ]
});
