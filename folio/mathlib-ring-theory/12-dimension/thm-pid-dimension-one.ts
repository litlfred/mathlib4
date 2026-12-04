import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pid-dimension-one",
  "title": "Principal ideal domains have dimension one",
  "uses": [
    "thm:pid-ufd",
    "def:maximal-ideal"
  ],
  "lean": {
    "ref": "mathlib:IsPrincipalIdealRing.ringKrullDim_eq_one",
    "validation": "external"
  },
  "proofs": [
    "prf:pid-dimension-one"
  ],
  "tags": [
    "key-result"
  ]
});
