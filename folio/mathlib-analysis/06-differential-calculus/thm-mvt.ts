import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mvt",
  "title": "The mean value theorem",
  "uses": [
    "def:fderiv"
  ],
  "lean": {
    "ref": "mathlib:exists_hasDerivAt_eq_slope",
    "validation": "external"
  },
  "proofs": [
    "prf:mvt"
  ],
  "tags": [
    "key-result"
  ]
});
