import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-finite-mul",
  "uses": [
    "lem:pw-finite-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.Finite.mul",
    "validation": "external"
  },
  "of": "lem:pw-finite-mul"
});
