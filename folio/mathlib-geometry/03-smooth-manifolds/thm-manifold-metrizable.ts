import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:manifold-metrizable",
  "title": "Manifolds are metrizable",
  "uses": [
    "def:charted-space"
  ],
  "lean": {
    "ref": "mathlib:Manifold.metrizableSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:manifold-metrizable"
  ],
  "tags": [
    "key-result"
  ]
});
