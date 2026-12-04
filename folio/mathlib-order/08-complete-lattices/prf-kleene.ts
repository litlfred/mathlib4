import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:kleene",
  "uses": [
    "thm:kleene"
  ],
  "lean": {
    "ref": "mathlib:fixedPoints.lfp_eq_sSup_iterate",
    "validation": "external"
  },
  "of": "thm:kleene"
});
