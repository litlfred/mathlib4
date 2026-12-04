import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:algebraic-closure-exists",
  "title": "Algebraic closures exist",
  "uses": [
    "def:minimal-polynomial"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicClosure.isAlgClosed",
    "validation": "external"
  },
  "proofs": [
    "prf:algebraic-closure-exists"
  ],
  "tags": [
    "key-result"
  ]
});
