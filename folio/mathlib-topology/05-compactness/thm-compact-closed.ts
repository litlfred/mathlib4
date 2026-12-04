import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:compact-closed",
  "title": "Compact subsets of a Hausdorff space are closed",
  "uses": [
    "def:hausdorff",
    "def:compact-set"
  ],
  "lean": {
    "ref": "mathlib:IsCompact.isClosed",
    "validation": "external"
  },
  "proofs": [
    "prf:compact-closed"
  ]
});
