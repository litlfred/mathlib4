import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pid-noetherian",
  "title": "Principal ideal rings are Noetherian",
  "uses": [
    "def:noetherian-ring"
  ],
  "lean": {
    "ref": "mathlib:PrincipalIdealRing.isNoetherianRing",
    "validation": "external"
  },
  "proofs": [
    "prf:pid-noetherian"
  ],
  "tags": [
    "key-result"
  ]
});
