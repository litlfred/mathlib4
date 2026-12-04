import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:stalk",
  "title": "The stalks of the structure sheaf",
  "uses": [
    "thm:global-sections"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Spec.stalkIso",
    "validation": "external"
  },
  "proofs": [
    "prf:stalk"
  ],
  "tags": [
    "key-result"
  ]
});
