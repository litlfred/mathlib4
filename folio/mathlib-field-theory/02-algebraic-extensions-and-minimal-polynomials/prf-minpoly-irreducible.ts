import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:minpoly-irreducible",
  "uses": [
    "thm:minpoly-irreducible"
  ],
  "lean": {
    "ref": "mathlib:minpoly.irreducible",
    "validation": "external"
  },
  "of": "thm:minpoly-irreducible"
});
