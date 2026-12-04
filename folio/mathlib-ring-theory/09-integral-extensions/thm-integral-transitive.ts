import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:integral-transitive",
  "title": "Integrality is transitive",
  "uses": [
    "def:integral-element"
  ],
  "lean": {
    "ref": "mathlib:isIntegral_trans",
    "validation": "external"
  },
  "proofs": [
    "prf:integral-transitive"
  ],
  "tags": [
    "key-result"
  ]
});
