import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:universal",
  "title": "The universal function",
  "uses": [
    "thm:exists-code"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.eval_part",
    "validation": "external"
  },
  "proofs": [
    "prf:universal"
  ],
  "tags": [
    "key-result"
  ]
});
