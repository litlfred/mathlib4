import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:turing-reducible",
  "title": "Computable means reducible to everything",
  "uses": [
    "thm:exists-code"
  ],
  "lean": {
    "ref": "mathlib:partrec_iff_forall_turingReducible",
    "validation": "external"
  },
  "proofs": [
    "prf:turing-reducible"
  ],
  "tags": [
    "key-result"
  ]
});
