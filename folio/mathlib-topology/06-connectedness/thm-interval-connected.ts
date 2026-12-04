import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:interval-connected",
  "title": "Closed intervals are connected",
  "uses": [
    "def:connected-space"
  ],
  "lean": {
    "ref": "mathlib:isPreconnected_Icc",
    "validation": "external"
  },
  "proofs": [
    "prf:interval-connected"
  ]
});
