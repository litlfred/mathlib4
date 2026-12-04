import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:homotopic-maps",
  "title": "Homotopic maps induce isomorphic functors",
  "uses": [
    "def:fundamental-groupoid"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.homotopicMapsNatIso",
    "validation": "external"
  },
  "proofs": [
    "prf:homotopic-maps"
  ],
  "tags": [
    "key-result"
  ]
});
