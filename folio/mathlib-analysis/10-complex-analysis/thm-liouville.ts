import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:liouville",
  "title": "Liouville's theorem",
  "uses": [
    "thm:cauchy-integral"
  ],
  "lean": {
    "ref": "mathlib:Differentiable.apply_eq_apply_of_bounded",
    "validation": "external"
  },
  "proofs": [
    "prf:liouville"
  ],
  "tags": [
    "key-result"
  ]
});
