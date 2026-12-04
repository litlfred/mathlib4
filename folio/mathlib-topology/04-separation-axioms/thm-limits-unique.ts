import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:limits-unique",
  "title": "Limits are unique in Hausdorff spaces",
  "uses": [
    "def:hausdorff"
  ],
  "lean": {
    "ref": "mathlib:tendsto_nhds_unique",
    "validation": "external"
  },
  "proofs": [
    "prf:limits-unique"
  ],
  "tags": [
    "key-result"
  ]
});
