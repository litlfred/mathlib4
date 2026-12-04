import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tychonoff",
  "title": "Tychonoff's theorem",
  "uses": [
    "def:compact-set"
  ],
  "lean": {
    "ref": "mathlib:isCompact_univ_pi",
    "validation": "external"
  },
  "proofs": [
    "prf:tychonoff"
  ],
  "tags": [
    "key-result"
  ]
});
