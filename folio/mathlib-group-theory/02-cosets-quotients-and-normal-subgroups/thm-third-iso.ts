import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:third-iso",
  "title": "The third isomorphism theorem",
  "uses": [
    "thm:first-iso"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientQuotientEquivQuotient",
    "validation": "external"
  },
  "proofs": [
    "prf:third-iso"
  ],
  "tags": [
    "key-result"
  ]
});
