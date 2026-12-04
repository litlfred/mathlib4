import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:multiset-coe",
  "uses": [
    "thm:multiset-coe"
  ],
  "lean": {
    "ref": "mathlib:Multiset.coe_eq_coe",
    "validation": "external"
  },
  "of": "thm:multiset-coe"
});
