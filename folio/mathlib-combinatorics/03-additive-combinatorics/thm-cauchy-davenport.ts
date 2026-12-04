import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cauchy-davenport",
  "title": "The Cauchy–Davenport theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ZMod.cauchy_davenport",
    "validation": "external"
  },
  "proofs": [
    "prf:cauchy-davenport"
  ],
  "tags": [
    "key-result"
  ]
});
