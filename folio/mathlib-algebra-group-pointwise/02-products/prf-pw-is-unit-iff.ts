import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-is-unit-iff",
  "uses": [
    "lem:pw-is-unit-iff"
  ],
  "lean": {
    "ref": "mathlib:Set.isUnit_iff",
    "validation": "external"
  },
  "of": "lem:pw-is-unit-iff"
});
