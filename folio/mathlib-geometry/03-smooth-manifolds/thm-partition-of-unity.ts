import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:partition-of-unity",
  "title": "Smooth partitions of unity",
  "uses": [
    "def:smooth-manifold",
    "thm:manifold-metrizable"
  ],
  "lean": {
    "ref": "mathlib:SmoothPartitionOfUnity.exists_isSubordinate",
    "validation": "external"
  },
  "proofs": [
    "prf:partition-of-unity"
  ],
  "tags": [
    "key-result"
  ]
});
