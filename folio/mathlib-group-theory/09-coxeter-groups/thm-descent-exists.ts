import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:descent-exists",
  "title": "Every nontrivial element has a descent",
  "uses": [
    "thm:length-parity"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.exists_leftDescent_of_ne_one",
    "validation": "external"
  },
  "proofs": [
    "prf:descent-exists"
  ],
  "tags": [
    "key-result"
  ]
});
