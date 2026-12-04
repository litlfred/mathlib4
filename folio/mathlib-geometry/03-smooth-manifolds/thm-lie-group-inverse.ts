import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lie-group-inverse",
  "title": "Inversion in a Lie group is smooth",
  "uses": [
    "def:smooth-manifold"
  ],
  "lean": {
    "ref": "mathlib:contMDiff_inv",
    "validation": "external"
  },
  "proofs": [
    "prf:lie-group-inverse"
  ],
  "tags": [
    "key-result"
  ]
});
