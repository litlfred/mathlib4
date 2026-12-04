import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:exists-code",
  "title": "Every partial recursive function has a code",
  "uses": [
    "def:partrec"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.exists_code",
    "validation": "external"
  },
  "proofs": [
    "prf:exists-code"
  ],
  "tags": [
    "key-result"
  ]
});
