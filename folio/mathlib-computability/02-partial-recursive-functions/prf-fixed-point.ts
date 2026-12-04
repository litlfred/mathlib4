import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fixed-point",
  "uses": [
    "thm:fixed-point"
  ],
  "lean": {
    "ref": "mathlib:Nat.Partrec.Code.fixed_point",
    "validation": "external"
  },
  "of": "thm:fixed-point"
});
