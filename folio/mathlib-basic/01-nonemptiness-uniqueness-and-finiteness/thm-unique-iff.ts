import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:unique-iff",
  "title": "Uniqueness is subsingleton and nonempty",
  "uses": [
    "def:unique"
  ],
  "lean": {
    "ref": "mathlib:unique_iff_subsingleton_and_nonempty",
    "validation": "external"
  },
  "proofs": [
    "prf:unique-iff"
  ],
  "tags": [
    "key-result"
  ]
});
