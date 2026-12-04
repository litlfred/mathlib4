import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:artin-rees",
  "uses": [
    "thm:artin-rees"
  ],
  "lean": {
    "ref": "mathlib:Ideal.exists_pow_inf_eq_pow_smul",
    "validation": "external"
  },
  "of": "thm:artin-rees"
});
