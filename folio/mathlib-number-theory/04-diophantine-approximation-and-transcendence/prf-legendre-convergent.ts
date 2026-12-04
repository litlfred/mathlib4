import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:legendre-convergent",
  "uses": [
    "thm:legendre-convergent"
  ],
  "lean": {
    "ref": "mathlib:Real.exists_rat_eq_convergent",
    "validation": "external"
  },
  "of": "thm:legendre-convergent"
});
