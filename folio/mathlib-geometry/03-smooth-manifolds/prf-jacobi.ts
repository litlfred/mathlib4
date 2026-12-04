import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:jacobi",
  "uses": [
    "thm:jacobi"
  ],
  "lean": {
    "ref": "mathlib:VectorField.leibniz_identity_mlieBracket",
    "validation": "external"
  },
  "of": "thm:jacobi"
});
