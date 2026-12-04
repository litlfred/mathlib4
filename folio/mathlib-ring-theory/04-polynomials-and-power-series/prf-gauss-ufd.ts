import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gauss-ufd",
  "uses": [
    "thm:gauss-ufd"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.uniqueFactorizationMonoid",
    "validation": "external"
  },
  "of": "thm:gauss-ufd"
});
