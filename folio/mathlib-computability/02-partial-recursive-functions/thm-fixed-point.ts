import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fixed-point",
  "title": "Kleene’s recursion theorem",
  "uses": [
    "thm:universal",
    "thm:smn"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.fixed_point",
    "validation": "external"
  },
  "proofs": [
    "prf:fixed-point"
  ],
  "tags": [
    "key-result"
  ]
});
