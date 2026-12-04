import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compact-to-t2",
  "title": "Continuous bijections from compact to Hausdorff spaces are homeomorphisms",
  "uses": [
    "thm:compact-closed"
  ],
  "lean": {
    "ref": "mathlib:Continuous.homeoOfEquivCompactToT2",
    "validation": "external"
  },
  "proofs": [
    "prf:compact-to-t2"
  ],
  "tags": [
    "key-result"
  ]
});
