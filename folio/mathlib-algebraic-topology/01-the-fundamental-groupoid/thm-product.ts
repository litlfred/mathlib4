import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:product",
  "title": "The fundamental groupoid of a product",
  "uses": [
    "def:fundamental-groupoid"
  ],
  "lean": {
    "ref": "mathlib:FundamentalGroupoidFunctor.prodIso",
    "validation": "external"
  },
  "proofs": [
    "prf:product"
  ],
  "tags": [
    "key-result"
  ]
});
