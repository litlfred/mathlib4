import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:continuum",
  "title": "The cardinality of the real numbers",
  "uses": [
    "thm:cantor"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mk_real",
    "validation": "external"
  },
  "proofs": [
    "prf:continuum"
  ],
  "tags": [
    "key-result"
  ]
});
