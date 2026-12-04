import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:turing-reducible",
  "uses": [
    "thm:turing-reducible"
  ],
  "lean": {
    "ref": "mathlib:partrec_iff_forall_turingReducible",
    "validation": "external"
  },
  "of": "thm:turing-reducible"
});
