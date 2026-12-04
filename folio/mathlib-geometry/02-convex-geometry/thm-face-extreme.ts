import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:face-extreme",
  "title": "Faces are extreme subsets",
  "uses": [
    "def:cone-face"
  ],
  "lean": {
    "ref": "mathlib:PointedCone.IsFaceOf.isExtreme",
    "validation": "external"
  },
  "proofs": [
    "prf:face-extreme"
  ],
  "tags": [
    "key-result"
  ]
});
