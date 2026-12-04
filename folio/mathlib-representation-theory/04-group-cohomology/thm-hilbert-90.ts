import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hilbert-90",
  "title": "Hilbert’s Theorem 90",
  "uses": [
    "def:group-cohomology"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.isMulCoboundary₁_of_isMulCocycle₁_of_aut_to_units",
    "validation": "external"
  },
  "proofs": [
    "prf:hilbert-90"
  ],
  "tags": [
    "key-result"
  ]
});
