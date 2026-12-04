import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ack-dominates",
  "uses": [
    "thm:ack-dominates"
  ],
  "lean": {
    "ref": "mathlib:exists_lt_ack_of_nat_primrec",
    "validation": "external"
  },
  "of": "thm:ack-dominates"
});
