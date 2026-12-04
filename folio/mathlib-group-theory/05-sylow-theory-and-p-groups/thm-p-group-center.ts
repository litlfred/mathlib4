import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:p-group-center",
  "title": "A nontrivial $p$-group has a nontrivial centre",
  "uses": [
    "thm:class-equation"
  ],
  "lean": {
    "ref": "mathlib:IsPGroup.center_nontrivial",
    "validation": "external"
  },
  "proofs": [
    "prf:p-group-center"
  ],
  "tags": [
    "key-result"
  ]
});
