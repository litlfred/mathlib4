import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hilbert-90-cyclic",
  "uses": [
    "thm:hilbert-90-cyclic"
  ],
  "lean": {
    "ref": "mathlib:groupCohomology.exists_div_of_norm_eq_one",
    "validation": "external"
  },
  "of": "thm:hilbert-90-cyclic"
});
