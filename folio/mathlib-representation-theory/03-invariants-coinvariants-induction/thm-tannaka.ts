import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tannaka",
  "title": "Tannaka duality for finite groups",
  "uses": [
    "def:representation"
  ],
  "lean": {
    "ref": "mathlib:TannakaDuality.FiniteGroup.equiv",
    "validation": "external"
  },
  "proofs": [
    "prf:tannaka"
  ],
  "tags": [
    "key-result"
  ]
});
