import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:reedy",
  "title": "The Reedy structure of the simplex category",
  "uses": [
    "thm:epi-mono"
  ],
  "lean": {
    "ref": "mathlib:SimplexCategory.reedyStructure",
    "validation": "external"
  },
  "proofs": [
    "prf:reedy"
  ],
  "tags": [
    "key-result"
  ]
});
