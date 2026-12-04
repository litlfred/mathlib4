import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:long-exact",
  "title": "The long exact sequence",
  "uses": [
    "def:group-cohomology"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.mapShortComplex₂_exact",
    "validation": "external"
  },
  "proofs": [
    "prf:long-exact"
  ],
  "tags": [
    "key-result"
  ]
});
