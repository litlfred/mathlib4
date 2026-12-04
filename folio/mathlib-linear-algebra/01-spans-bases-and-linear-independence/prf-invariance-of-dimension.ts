import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:invariance-of-dimension",
  "uses": [
    "thm:invariance-of-dimension"
  ],
  "lean": {
    "ref": "mathlib:mk_eq_mk_of_basis",
    "validation": "external"
  },
  "of": "thm:invariance-of-dimension"
});
