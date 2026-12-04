import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:s5-not-solvable",
  "uses": [
    "thm:s5-not-solvable"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.not_isSolvable_fin_5",
    "validation": "external"
  },
  "of": "thm:s5-not-solvable"
});
