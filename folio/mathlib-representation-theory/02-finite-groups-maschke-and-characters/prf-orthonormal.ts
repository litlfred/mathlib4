import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:orthonormal",
  "uses": [
    "thm:orthonormal"
  ],
  "lean": {
    "ref": "mathlib:Representation.char_orthonormal",
    "validation": "external"
  },
  "of": "thm:orthonormal"
});
