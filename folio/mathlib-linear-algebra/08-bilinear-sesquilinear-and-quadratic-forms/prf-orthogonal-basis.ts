import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:orthogonal-basis",
  "uses": [
    "thm:orthogonal-basis"
  ],
  "lean": {
    "ref": "mathlib:LinearMap.BilinForm.exists_orthogonal_basis",
    "validation": "external"
  },
  "of": "thm:orthogonal-basis"
});
