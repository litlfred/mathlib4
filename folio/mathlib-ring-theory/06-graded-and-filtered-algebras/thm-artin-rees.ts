import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:artin-rees",
  "title": "The Artin–Rees lemma",
  "uses": [
    "def:noetherian-ring"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_pow_inf_eq_pow_smul",
    "validation": "external"
  },
  "proofs": [
    "prf:artin-rees"
  ],
  "tags": [
    "key-result"
  ]
});
