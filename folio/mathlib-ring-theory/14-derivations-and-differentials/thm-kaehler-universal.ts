import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kaehler-universal",
  "title": "The universal property of Kähler differentials",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:KaehlerDifferential.linearMapEquivDerivation",
    "validation": "external"
  },
  "proofs": [
    "prf:kaehler-universal"
  ],
  "tags": [
    "key-result"
  ]
});
