import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:galois-sup",
  "title": "Left adjoints preserve suprema",
  "uses": [
    "def:complete-lattice"
  ],
  "lean": {
    "ref": "mathlib:GaloisConnection.l_sSup",
    "validation": "external"
  },
  "proofs": [
    "prf:galois-sup"
  ],
  "tags": [
    "key-result"
  ]
});
