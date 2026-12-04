import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:smn",
  "title": "The s-m-n theorem",
  "uses": [
    "thm:exists-code"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.smn",
    "validation": "external"
  },
  "proofs": [
    "prf:smn"
  ],
  "tags": [
    "key-result"
  ]
});
