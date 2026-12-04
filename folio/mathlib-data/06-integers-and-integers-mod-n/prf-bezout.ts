import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bezout",
  "uses": [
    "thm:bezout"
  ],
  "lean": {
    "ref": "mathlib:Int.gcd_eq_gcd_ab",
    "validation": "external"
  },
  "of": "thm:bezout"
});
