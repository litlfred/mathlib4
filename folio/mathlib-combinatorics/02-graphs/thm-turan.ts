import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:turan",
  "title": "Turán’s theorem",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:SimpleGraph.isTuranMaximal_iff_nonempty_iso_turanGraph",
    "validation": "external"
  },
  "proofs": [
    "prf:turan"
  ],
  "tags": [
    "key-result"
  ]
});
