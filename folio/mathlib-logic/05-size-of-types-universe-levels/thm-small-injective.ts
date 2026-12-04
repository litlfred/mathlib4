import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:small-injective",
  "title": "Smallness passes along injections",
  "uses": [
    "def:injective",
    "def:equiv"
  ],
  "lean": {
    "ref": "mathlib:small_of_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:small-injective"
  ],
  "tags": [
    "key-result"
  ]
});
