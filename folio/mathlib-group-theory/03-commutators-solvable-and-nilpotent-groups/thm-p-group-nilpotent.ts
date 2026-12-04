import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:p-group-nilpotent",
  "title": "Finite $p$-groups are nilpotent",
  "uses": [
    "def:solvable-group"
  ],
  "lean": {
    "ref": "mathlib:IsPGroup.isNilpotent",
    "validation": "external"
  },
  "proofs": [
    "prf:p-group-nilpotent"
  ],
  "tags": [
    "key-result"
  ]
});
