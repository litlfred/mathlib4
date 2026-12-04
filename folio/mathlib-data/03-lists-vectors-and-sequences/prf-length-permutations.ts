import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:length-permutations",
  "uses": [
    "thm:length-permutations"
  ],
  "lean": {
    "ref": "mathlib:List.length_permutations",
    "validation": "external"
  },
  "of": "thm:length-permutations"
});
