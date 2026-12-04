import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:vandermonde",
  "uses": [
    "thm:vandermonde"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_vandermonde",
    "validation": "external"
  },
  "of": "thm:vandermonde"
});
