import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:two-squares",
  "uses": [
    "thm:two-squares"
  ],
  "lean": {
    "ref": "mathlib:Nat.Prime.sq_add_sq",
    "validation": "external"
  },
  "of": "thm:two-squares"
});
