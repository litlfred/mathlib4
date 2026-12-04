import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compact-image",
  "title": "Continuous images of compact sets are compact",
  "uses": [
    "def:compact-set",
    "def:continuous"
  ],
  "lean": {
    "ref": "mathlib:IsCompact.image",
    "validation": "external"
  },
  "proofs": [
    "prf:compact-image"
  ]
});
