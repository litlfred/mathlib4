import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ken-brown",
  "uses": [
    "thm:ken-brown"
  ],
  "lean": {
    "ref": "mathlib:HomotopicalAlgebra.CofibrantBrownFactorization",
    "validation": "external"
  },
  "of": "thm:ken-brown"
});
