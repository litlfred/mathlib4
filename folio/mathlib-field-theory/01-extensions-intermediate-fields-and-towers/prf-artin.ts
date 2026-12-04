import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:artin",
  "uses": [
    "thm:artin"
  ],
  "lean": {
    "ref": "mathlib:FixedPoints.finrank_eq_card",
    "validation": "external"
  },
  "of": "thm:artin"
});
