import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ergodic-const",
  "uses": [
    "thm:ergodic-const"
  ],
  "lean": {
    "ref": "mathlib:Ergodic.ae_eq_const_of_ae_eq_comp_ae",
    "validation": "external"
  },
  "of": "thm:ergodic-const"
});
