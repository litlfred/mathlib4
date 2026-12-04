import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:solvable-extension",
  "title": "Solvability is closed under extensions",
  "uses": [
    "def:solvable-group"
  ],
  "lean": {
    "ref": "mathlib:isSolvable_of_ker_le_range",
    "validation": "external"
  },
  "proofs": [
    "prf:solvable-extension"
  ],
  "tags": [
    "key-result"
  ]
});
