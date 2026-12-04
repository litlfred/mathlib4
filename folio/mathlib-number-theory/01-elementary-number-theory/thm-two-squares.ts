import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:two-squares",
  "title": "Fermat’s two-square theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.Prime.sq_add_sq",
    "validation": "external"
  },
  "proofs": [
    "prf:two-squares"
  ],
  "tags": [
    "key-result"
  ]
});
