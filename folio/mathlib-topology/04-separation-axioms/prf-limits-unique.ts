import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:limits-unique",
  "uses": [
    "thm:limits-unique"
  ],
  "lean": {
    "ref": "mathlib:tendsto_nhds_unique",
    "validation": "external"
  },
  "of": "thm:limits-unique"
});
