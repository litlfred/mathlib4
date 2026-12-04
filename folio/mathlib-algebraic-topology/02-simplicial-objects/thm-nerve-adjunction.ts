import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nerve-adjunction",
  "title": "The nerve and the homotopy category",
  "uses": [
    "thm:nerve-quasicategory"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.nerveAdjunction",
    "validation": "external"
  },
  "proofs": [
    "prf:nerve-adjunction"
  ],
  "tags": [
    "key-result"
  ]
});
