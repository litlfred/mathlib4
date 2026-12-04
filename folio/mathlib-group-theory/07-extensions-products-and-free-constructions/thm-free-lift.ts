import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:free-lift",
  "title": "The universal property of free groups",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:FreeGroup.lift_unique",
    "validation": "external"
  },
  "proofs": [
    "prf:free-lift"
  ],
  "tags": [
    "key-result"
  ]
});
