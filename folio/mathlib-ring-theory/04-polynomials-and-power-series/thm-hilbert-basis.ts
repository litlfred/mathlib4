import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hilbert-basis",
  "title": "Hilbert’s basis theorem",
  "uses": [
    "def:noetherian-ring"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.isNoetherianRing",
    "validation": "external"
  },
  "proofs": [
    "prf:hilbert-basis"
  ],
  "tags": [
    "key-result"
  ]
});
