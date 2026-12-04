import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ord-connected-inter",
  "title": "Intersections of order-connected sets",
  "uses": [],
  "lean": {
    "ref": "mathlib:Set.OrdConnected.inter",
    "validation": "external"
  },
  "proofs": [
    "prf:ord-connected-inter"
  ],
  "tags": [
    "key-result"
  ]
});
