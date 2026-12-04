import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:konig",
  "uses": [
    "thm:konig"
  ],
  "lean": {
    "ref": "mathlib:exists_seq_covby_of_forall_covby_finite",
    "validation": "external"
  },
  "of": "thm:konig"
});
