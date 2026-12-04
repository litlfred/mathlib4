import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:galois-field",
  "uses": [
    "thm:galois-field"
  ],
  "lean": {
    "ref": "mathlib:GaloisField.card",
    "validation": "external"
  },
  "of": "thm:galois-field"
});
