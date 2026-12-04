import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:whitney",
  "title": "The Whitney embedding theorem for compact manifolds",
  "uses": [
    "thm:partition-of-unity",
    "thm:chain-rule"
  ],
  "lean": {
    "ref": "mathlib:exists_embedding_euclidean_of_compact",
    "validation": "external"
  },
  "proofs": [
    "prf:whitney"
  ],
  "tags": [
    "key-result"
  ]
});
