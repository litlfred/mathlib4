import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:simply-connected-iff",
  "title": "Characterisations of simple connectivity",
  "uses": [
    "def:simply-connected"
  ],
  "lean": {
    "ref": "mathlib:simply_connected_iff_loops_nullhomotopic",
    "validation": "external"
  },
  "proofs": [
    "prf:simply-connected-iff"
  ],
  "tags": [
    "key-result"
  ]
});
