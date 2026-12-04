import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:schur-zassenhaus",
  "uses": [
    "thm:schur-zassenhaus"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.exists_right_complement'_of_coprime",
    "validation": "external"
  },
  "of": "thm:schur-zassenhaus"
});
