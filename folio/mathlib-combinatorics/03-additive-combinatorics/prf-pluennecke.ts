import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pluennecke",
  "uses": [
    "thm:pluennecke"
  ],
  "lean": {
    "ref": "mathlib:Finset.pluennecke_ruzsa_inequality_pow_div_pow_div",
    "validation": "external"
  },
  "of": "thm:pluennecke"
});
