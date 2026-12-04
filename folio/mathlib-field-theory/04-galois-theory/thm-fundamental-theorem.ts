import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fundamental-theorem",
  "title": "The fundamental theorem of Galois theory",
  "uses": [
    "thm:card-aut",
    "thm:artin"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.intermediateFieldEquivSubgroup",
    "validation": "external"
  },
  "proofs": [
    "prf:fundamental-theorem"
  ],
  "tags": [
    "key-result"
  ]
});
