import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pid-ufd",
  "title": "Principal ideal domains are unique factorisation domains",
  "uses": [
    "thm:pid-noetherian",
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:PrincipalIdealRing.to_uniqueFactorizationMonoid",
    "validation": "external"
  },
  "proofs": [
    "prf:pid-ufd"
  ],
  "tags": [
    "key-result"
  ]
});
