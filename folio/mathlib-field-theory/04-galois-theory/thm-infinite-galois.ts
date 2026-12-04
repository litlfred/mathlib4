import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:infinite-galois",
  "title": "The fundamental theorem for infinite Galois extensions",
  "uses": [
    "thm:fundamental-theorem"
  ],
  "lean": {
    "ref": "mathlib:InfiniteGalois.IntermediateFieldEquivClosedSubgroup",
    "validation": "external"
  },
  "proofs": [
    "prf:infinite-galois"
  ],
  "tags": [
    "key-result"
  ]
});
