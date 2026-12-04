import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:presburger-semilinear",
  "title": "Presburger-definable sets are semilinear",
  "uses": [
    "def:structure"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.presburger.definable_iff_isSemilinearSet",
    "validation": "external"
  },
  "proofs": [
    "prf:presburger-semilinear"
  ],
  "tags": [
    "key-result"
  ]
});
