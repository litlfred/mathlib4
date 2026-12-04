import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:algebraic-closure-unique",
  "title": "Algebraic closures are unique",
  "uses": [
    "thm:algebraic-closure-exists"
  ],
  "lean": {
    "ref": "mathlib:IsAlgClosure.equiv",
    "validation": "external"
  },
  "proofs": [
    "prf:algebraic-closure-unique"
  ],
  "tags": [
    "key-result"
  ]
});
