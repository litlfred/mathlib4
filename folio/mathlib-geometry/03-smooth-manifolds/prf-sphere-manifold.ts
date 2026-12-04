import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sphere-manifold",
  "uses": [
    "thm:sphere-manifold"
  ],
  "lean": {
    "ref": "mathlib:EuclideanSpace.instIsManifoldSphere",
    "validation": "external"
  },
  "of": "thm:sphere-manifold"
});
