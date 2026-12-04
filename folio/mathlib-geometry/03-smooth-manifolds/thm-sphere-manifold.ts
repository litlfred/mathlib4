import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sphere-manifold",
  "title": "The sphere is an analytic manifold",
  "uses": [
    "def:smooth-manifold"
  ],
  "lean": {
    "ref": "mathlib:EuclideanSpace.instIsManifoldSphere",
    "validation": "external"
  },
  "proofs": [
    "prf:sphere-manifold"
  ],
  "tags": [
    "key-result"
  ]
});
