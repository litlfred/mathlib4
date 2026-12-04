import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fixed-limit",
  "title": "Limits of orbits are fixed points",
  "uses": [],
  "lean": {
    "ref": "mathlib:isFixedPt_of_tendsto_iterate",
    "validation": "external"
  },
  "proofs": [
    "prf:fixed-limit"
  ],
  "tags": [
    "key-result"
  ]
});
