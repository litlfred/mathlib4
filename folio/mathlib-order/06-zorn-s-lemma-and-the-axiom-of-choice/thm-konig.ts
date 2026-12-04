import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:konig",
  "title": "Kőnig’s lemma",
  "uses": [],
  "lean": {
    "ref": "mathlib:exists_seq_covby_of_forall_covby_finite",
    "validation": "external"
  },
  "proofs": [
    "prf:konig"
  ],
  "tags": [
    "key-result"
  ]
});
