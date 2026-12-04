import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ergodic-const",
  "title": "Invariant functions of ergodic maps are constant",
  "uses": [
    "def:ergodic"
  ],
  "lean": {
    "ref": "mathlib:Ergodic.ae_eq_const_of_ae_eq_comp_ae",
    "validation": "external"
  },
  "proofs": [
    "prf:ergodic-const"
  ],
  "tags": [
    "key-result"
  ]
});
