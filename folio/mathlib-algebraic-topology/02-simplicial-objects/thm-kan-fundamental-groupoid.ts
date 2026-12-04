import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kan-fundamental-groupoid",
  "title": "The fundamental groupoid of a Kan complex",
  "uses": [
    "thm:nerve-adjunction",
    "def:kan-complex"
  ],
  "lean": {
    "ref": "mathlib:SSet.KanComplex.isoCatFundamentalGroupoid",
    "validation": "external"
  },
  "proofs": [
    "prf:kan-fundamental-groupoid"
  ],
  "tags": [
    "key-result"
  ]
});
