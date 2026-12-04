import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prim-iff",
  "title": "Two definitions of primitive recursion agree",
  "uses": [
    "def:primrec"
  ],
  "lean": {
    "ref": "mathlib:Nat.Primrec'.prim_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:prim-iff"
  ],
  "tags": [
    "key-result"
  ]
});
