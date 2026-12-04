import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:frobenius",
  "title": "Frobenius reciprocity",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:Rep.indResHomEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:frobenius"
  ],
  "tags": [
    "key-result"
  ]
});
