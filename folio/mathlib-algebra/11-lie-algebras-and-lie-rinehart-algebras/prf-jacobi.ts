import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:jacobi",
  "uses": [
    "thm:jacobi"
  ],
  "lean": {
    "ref": "mathlib:lie_jacobi",
    "validation": "external"
  },
  "of": "thm:jacobi"
});
