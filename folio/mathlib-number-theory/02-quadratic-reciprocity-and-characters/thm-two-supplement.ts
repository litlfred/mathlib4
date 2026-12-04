import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:two-supplement",
  "title": "The second supplementary law",
  "uses": [
    "def:legendre-symbol"
  ],
  "lean": {
    "ref": "mathlib:ZMod.exists_sq_eq_two_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:two-supplement"
  ],
  "tags": [
    "key-result"
  ]
});
