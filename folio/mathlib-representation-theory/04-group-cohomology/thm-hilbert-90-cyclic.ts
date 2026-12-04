import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hilbert-90-cyclic",
  "title": "Hilbert’s Theorem 90 for cyclic extensions",
  "uses": [
    "thm:hilbert-90",
    "thm:cyclic"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.exists_div_of_norm_eq_one",
    "validation": "external"
  },
  "proofs": [
    "prf:hilbert-90-cyclic"
  ],
  "tags": [
    "key-result"
  ]
});
