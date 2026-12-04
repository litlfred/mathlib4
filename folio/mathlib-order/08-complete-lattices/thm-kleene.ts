import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kleene",
  "title": "Kleene’s fixed point theorem",
  "uses": [
    "def:complete-lattice"
  ],
  "lean": {
    "ref": "mathlib:fixedPoints.lfp_eq_sSup_iterate",
    "validation": "external"
  },
  "proofs": [
    "prf:kleene"
  ],
  "tags": [
    "key-result"
  ]
});
