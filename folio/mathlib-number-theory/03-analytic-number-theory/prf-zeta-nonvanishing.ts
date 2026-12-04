import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zeta-nonvanishing",
  "uses": [
    "thm:zeta-nonvanishing"
  ],
  "lean": {
    "ref": "mathlib:riemannZeta_ne_zero_of_one_le_re",
    "validation": "external"
  },
  "of": "thm:zeta-nonvanishing"
});
