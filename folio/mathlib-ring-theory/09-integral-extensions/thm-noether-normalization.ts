import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:noether-normalization",
  "title": "Noether normalisation",
  "uses": [
    "thm:integral-transitive"
  ],
  "lean": {
    "ref": "mathlib:exists_finite_inj_algHom_of_fg",
    "validation": "external"
  },
  "proofs": [
    "prf:noether-normalization"
  ],
  "tags": [
    "key-result"
  ]
});
