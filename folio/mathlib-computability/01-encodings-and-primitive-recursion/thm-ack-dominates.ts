import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ack-dominates",
  "title": "Ackermann’s function dominates primitive recursion",
  "uses": [
    "def:primrec"
  ],
  "lean": {
    "ref": "mathlib:exists_lt_ack_of_nat_primrec",
    "validation": "external"
  },
  "proofs": [
    "prf:ack-dominates"
  ],
  "tags": [
    "key-result"
  ]
});
