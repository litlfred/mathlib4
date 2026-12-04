import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:icc-union",
  "uses": [
    "thm:icc-union"
  ],
  "lean": {
    "ref": "mathlib:Set.Icc_union_Icc_eq_Icc",
    "validation": "external"
  },
  "of": "thm:icc-union"
});
