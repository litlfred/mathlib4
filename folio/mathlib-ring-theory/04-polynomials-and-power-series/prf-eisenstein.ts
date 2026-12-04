import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:eisenstein",
  "uses": [
    "thm:eisenstein"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.irreducible_of_eisenstein_criterion",
    "validation": "external"
  },
  "of": "thm:eisenstein"
});
