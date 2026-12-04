import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:diamond",
  "title": "The diamond isomorphism",
  "uses": [
    "def:lattice"
  ],
  "lean": {
    "ref": "mathlib:infIccOrderIsoIccSup",
    "validation": "external"
  },
  "proofs": [
    "prf:diamond"
  ],
  "tags": [
    "key-result"
  ]
});
