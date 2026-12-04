import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:power-cof",
  "uses": [
    "thm:power-cof"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.lt_power_cof_ord",
    "validation": "external"
  },
  "of": "thm:power-cof"
});
