import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:first-iso",
  "title": "The first isomorphism theorem",
  "uses": [
    "def:normal-subgroup"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientKerEquivRange",
    "validation": "external"
  },
  "proofs": [
    "prf:first-iso"
  ],
  "tags": [
    "key-result"
  ]
});
