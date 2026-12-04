import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:legendre-convergent",
  "title": "Legendre’s theorem on continued fractions",
  "uses": [],
  "lean": {
    "ref": "mathlib:Real.exists_rat_eq_convergent",
    "validation": "external"
  },
  "proofs": [
    "prf:legendre-convergent"
  ],
  "tags": [
    "key-result"
  ]
});
