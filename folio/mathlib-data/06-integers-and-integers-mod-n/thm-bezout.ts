import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bezout",
  "title": "Bézout identity",
  "uses": [],
  "lean": {
    "ref": "mathlib:Int.gcd_eq_gcd_ab",
    "validation": "external"
  },
  "proofs": [
    "prf:bezout"
  ],
  "tags": [
    "key-result"
  ]
});
