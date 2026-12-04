import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:siegel",
  "title": "Siegel’s lemma",
  "uses": [],
  "lean": {
    "ref": "mathlib:Int.Matrix.exists_ne_zero_int_vec_norm_le",
    "validation": "external"
  },
  "proofs": [
    "prf:siegel"
  ],
  "tags": [
    "key-result"
  ]
});
