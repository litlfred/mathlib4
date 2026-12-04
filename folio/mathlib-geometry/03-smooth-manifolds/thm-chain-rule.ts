import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chain-rule",
  "title": "The chain rule on manifolds",
  "uses": [
    "def:smooth-manifold"
  ],
  "lean": {
    "ref": "mathlib:mfderiv_comp",
    "validation": "external"
  },
  "proofs": [
    "prf:chain-rule"
  ],
  "tags": [
    "key-result"
  ]
});
