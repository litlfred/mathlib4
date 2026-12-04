import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-real",
  "title": "The cardinality of the continuum",
  "uses": [
    "thm:real-complete",
    "thm:cantor"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mk_real",
    "validation": "external"
  },
  "proofs": [
    "prf:card-real"
  ],
  "tags": [
    "key-result"
  ]
});
