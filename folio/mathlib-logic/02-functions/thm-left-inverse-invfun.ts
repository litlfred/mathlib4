import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:left-inverse-invfun",
  "title": "Injective functions have left inverses",
  "uses": [
    "def:injective"
  ],
  "lean": {
    "ref": "mathlib:Function.leftInverse_invFun",
    "validation": "external"
  },
  "proofs": [
    "prf:left-inverse-invfun"
  ],
  "tags": [
    "key-result"
  ]
});
