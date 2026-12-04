import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:perfect-separable",
  "uses": [
    "thm:perfect-separable"
  ],
  "lean": {
    "ref": "mathlib:PerfectField.separable_of_irreducible",
    "validation": "external"
  },
  "of": "thm:perfect-separable"
});
