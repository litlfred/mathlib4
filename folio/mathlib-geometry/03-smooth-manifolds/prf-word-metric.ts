import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:word-metric",
  "uses": [
    "thm:word-metric"
  ],
  "lean": {
    "ref": "mathlib:Group.Generators.wordLength_mul_le",
    "validation": "external"
  },
  "of": "thm:word-metric"
});
