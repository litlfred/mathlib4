import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ga-smul-inv-smul",
  "uses": [
    "lem:ga-smul-inv-smul"
  ],
  "lean": {
    "ref": "mathlib:smul_inv_smul",
    "validation": "external"
  },
  "of": "lem:ga-smul-inv-smul"
});
