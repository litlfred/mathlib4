import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:simply-connected-iff",
  "uses": [
    "thm:simply-connected-iff"
  ],
  "lean": {
    "ref": "mathlib:simply_connected_iff_loops_nullhomotopic",
    "validation": "external"
  },
  "of": "thm:simply-connected-iff"
});
