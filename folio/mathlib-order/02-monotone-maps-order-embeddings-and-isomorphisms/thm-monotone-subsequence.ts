import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:monotone-subsequence",
  "title": "Every sequence has a monotone subsequence",
  "uses": [
    "def:monotone"
  ],
  "lean": {
    "ref": "mathlib:exists_increasing_or_nonincreasing_subseq",
    "validation": "external"
  },
  "proofs": [
    "prf:monotone-subsequence"
  ],
  "tags": [
    "key-result"
  ]
});
