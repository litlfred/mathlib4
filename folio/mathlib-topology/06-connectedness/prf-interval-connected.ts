import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:interval-connected",
  "uses": [
    "thm:interval-connected"
  ],
  "lean": {
    "ref": "mathlib:isPreconnected_Icc",
    "validation": "external"
  },
  "of": "thm:interval-connected"
});
