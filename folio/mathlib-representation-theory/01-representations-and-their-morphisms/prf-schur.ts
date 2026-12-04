import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:schur",
  "uses": [
    "thm:schur"
  ],
  "lean": {
    "ref": "mathlib:Representation.IsIrreducible.bijective_or_eq_zero",
    "validation": "external"
  },
  "of": "thm:schur"
});
