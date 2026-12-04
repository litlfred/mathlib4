import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:beta-lemma",
  "title": "Gödel’s beta function lemma",
  "uses": [
    "thm:coprime-moduli"
  ],
  "lean": {
    "ref": "mathlib:Nat.beta_unbeta_coe",
    "validation": "external"
  },
  "proofs": [
    "prf:beta-lemma"
  ],
  "tags": [
    "key-result"
  ]
});
