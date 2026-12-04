import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:icc-union",
  "title": "Gluing intervals",
  "uses": [],
  "lean": {
    "ref": "mathlib:Set.Icc_union_Icc_eq_Icc",
    "validation": "external"
  },
  "proofs": [
    "prf:icc-union"
  ],
  "tags": [
    "key-result"
  ]
});
