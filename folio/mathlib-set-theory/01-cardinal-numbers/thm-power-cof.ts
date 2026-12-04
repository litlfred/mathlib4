import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:power-cof",
  "title": "A cardinal is smaller than its power to its cofinality",
  "uses": [
    "thm:konig"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.lt_power_cof_ord",
    "validation": "external"
  },
  "proofs": [
    "prf:power-cof"
  ]
});
