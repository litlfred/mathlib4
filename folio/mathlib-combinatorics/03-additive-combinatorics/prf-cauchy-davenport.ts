import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cauchy-davenport",
  "uses": [
    "thm:cauchy-davenport"
  ],
  "lean": {
    "ref": "mathlib:ZMod.cauchy_davenport",
    "validation": "external"
  },
  "of": "thm:cauchy-davenport"
});
