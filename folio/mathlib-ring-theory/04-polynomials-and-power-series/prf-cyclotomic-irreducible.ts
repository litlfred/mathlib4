import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cyclotomic-irreducible",
  "uses": [
    "thm:cyclotomic-irreducible"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.cyclotomic.irreducible",
    "validation": "external"
  },
  "of": "thm:cyclotomic-irreducible"
});
