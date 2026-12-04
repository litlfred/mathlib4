import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rotation-ergodic",
  "title": "Ergodicity of circle rotations",
  "uses": [
    "def:ergodic"
  ],
  "lean": {
    "ref": "mathlib:AddCircle.ergodic_add_left",
    "validation": "external"
  },
  "proofs": [
    "prf:rotation-ergodic"
  ],
  "tags": [
    "key-result"
  ]
});
