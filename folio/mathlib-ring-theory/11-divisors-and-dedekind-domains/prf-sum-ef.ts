import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sum-ef",
  "uses": [
    "thm:sum-ef"
  ],
  "lean": {
    "ref": "mathlib:Ideal.sum_ramification_inertia_eq_finrank",
    "validation": "external"
  },
  "of": "thm:sum-ef"
});
