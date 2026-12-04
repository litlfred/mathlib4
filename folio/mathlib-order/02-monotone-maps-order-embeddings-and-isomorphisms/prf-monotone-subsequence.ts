import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:monotone-subsequence",
  "uses": [
    "thm:monotone-subsequence"
  ],
  "lean": {
    "ref": "mathlib:exists_increasing_or_nonincreasing_subseq",
    "validation": "external"
  },
  "of": "thm:monotone-subsequence"
});
