import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-iunion-mul",
  "uses": [
    "lem:pw-iunion-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.iUnion_mul",
    "validation": "external"
  },
  "of": "lem:pw-iunion-mul"
});
