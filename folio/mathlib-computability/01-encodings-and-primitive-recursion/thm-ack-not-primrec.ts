import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ack-not-primrec",
  "title": "Ackermann’s function is not primitive recursive",
  "uses": [
    "thm:ack-dominates"
  ],
  "lean": {
    "ref": "mathlib:not_nat_primrec_ack_self",
    "validation": "external"
  },
  "proofs": [
    "prf:ack-not-primrec"
  ],
  "tags": [
    "key-result"
  ]
});
