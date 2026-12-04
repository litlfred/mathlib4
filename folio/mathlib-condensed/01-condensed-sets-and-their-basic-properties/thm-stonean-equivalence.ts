import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stonean-equivalence",
  "title": "Condensed objects are sheaves on extremally disconnected spaces",
  "uses": [
    "def:condensed"
  ],
  "lean": {
    "ref": "mathlib:Condensed.StoneanCompHaus.equivalence",
    "validation": "external"
  },
  "proofs": [
    "prf:stonean-equivalence"
  ],
  "tags": [
    "key-result"
  ]
});
