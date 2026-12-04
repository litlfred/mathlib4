import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ack-not-primrec",
  "uses": [
    "thm:ack-not-primrec"
  ],
  "lean": {
    "ref": "mathlib:not_nat_primrec_ack_self",
    "validation": "external"
  },
  "of": "thm:ack-not-primrec"
});
