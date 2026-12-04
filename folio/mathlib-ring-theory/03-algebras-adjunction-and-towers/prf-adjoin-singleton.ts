import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:adjoin-singleton",
  "uses": [
    "thm:adjoin-singleton"
  ],
  "lean": {
    "ref": "mathlib:Algebra.adjoin_singleton_eq_range_aeval",
    "validation": "external"
  },
  "of": "thm:adjoin-singleton"
});
