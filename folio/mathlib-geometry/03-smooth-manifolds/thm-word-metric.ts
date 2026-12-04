import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:word-metric",
  "title": "The word metric",
  "uses": [],
  "lean": {
    "ref": "mathlib:Group.Generators.wordLength_mul_le",
    "validation": "external"
  },
  "proofs": [
    "prf:word-metric"
  ],
  "tags": [
    "key-result"
  ]
});
