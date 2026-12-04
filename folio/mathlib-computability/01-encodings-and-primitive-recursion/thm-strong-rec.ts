import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:strong-rec",
  "title": "Course-of-values recursion",
  "uses": [
    "thm:prim-iff"
  ],
  "lean": {
    "ref": "mathlib:Primrec.nat_strong_rec",
    "validation": "external"
  },
  "proofs": [
    "prf:strong-rec"
  ],
  "tags": [
    "key-result"
  ]
});
