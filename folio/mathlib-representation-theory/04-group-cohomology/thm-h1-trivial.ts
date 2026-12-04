import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:h1-trivial",
  "title": "First cohomology with trivial coefficients",
  "uses": [
    "def:group-cohomology"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.H1IsoOfIsTrivial",
    "validation": "external"
  },
  "proofs": [
    "prf:h1-trivial"
  ],
  "tags": [
    "key-result"
  ]
});
