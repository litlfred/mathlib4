import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:maximal-ergodic",
  "title": "The maximal ergodic theorem",
  "uses": [
    "def:ergodic"
  ],
  "lean": {
    "ref": "mathlib:mul_measureReal_lt_birkhoffAverageSup_le_integral",
    "validation": "external"
  },
  "proofs": [
    "prf:maximal-ergodic"
  ],
  "tags": [
    "key-result"
  ]
});
