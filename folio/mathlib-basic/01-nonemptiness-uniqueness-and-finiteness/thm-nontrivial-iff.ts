import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nontrivial-iff",
  "title": "Nontrivial or subsingleton",
  "uses": [
    "def:nontrivial"
  ],
  "lean": {
    "ref": "mathlib:not_nontrivial_iff_subsingleton",
    "validation": "external"
  },
  "proofs": [
    "prf:nontrivial-iff"
  ],
  "tags": [
    "key-result"
  ]
});
