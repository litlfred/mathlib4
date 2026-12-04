import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:knaster-tarski",
  "title": "The Knaster–Tarski fixed point theorem",
  "uses": [
    "def:complete-lattice"
  ],
  "lean": {
    "ref": "mathlib:OrderHom.isLeast_lfp_le",
    "validation": "external"
  },
  "proofs": [
    "prf:knaster-tarski"
  ],
  "tags": [
    "key-result"
  ]
});
