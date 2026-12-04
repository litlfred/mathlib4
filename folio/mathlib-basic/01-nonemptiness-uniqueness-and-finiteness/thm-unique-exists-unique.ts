import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:unique-exists-unique",
  "title": "Uniqueness and unique existence",
  "uses": [
    "def:unique"
  ],
  "lean": {
    "ref": "mathlib:unique_iff_existsUnique",
    "validation": "external"
  },
  "proofs": [
    "prf:unique-exists-unique"
  ],
  "tags": [
    "key-result"
  ]
});
