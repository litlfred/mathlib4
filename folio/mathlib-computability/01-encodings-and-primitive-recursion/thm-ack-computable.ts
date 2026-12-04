import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ack-computable",
  "title": "Ackermann’s function is computable",
  "uses": [
    "thm:ack-not-primrec",
    "def:partrec"
  ],
  "lean": {
    "ref": "mathlib:computable₂_ack",
    "validation": "external"
  },
  "proofs": [
    "prf:ack-computable"
  ],
  "tags": [
    "key-result"
  ]
});
