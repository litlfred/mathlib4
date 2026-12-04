import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lawvere",
  "title": "Lawvere’s fixed-point theorem for types",
  "uses": [
    "def:surjective"
  ],
  "lean": {
    "ref": "mathlib:Function.exists_fixed_point_of_surjective",
    "validation": "external"
  },
  "proofs": [
    "prf:lawvere"
  ],
  "tags": [
    "key-result"
  ]
});
