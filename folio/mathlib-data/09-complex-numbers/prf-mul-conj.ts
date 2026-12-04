import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mul-conj",
  "uses": [
    "thm:mul-conj"
  ],
  "lean": {
    "ref": "mathlib:Complex.mul_conj",
    "validation": "external"
  },
  "of": "thm:mul-conj"
});
