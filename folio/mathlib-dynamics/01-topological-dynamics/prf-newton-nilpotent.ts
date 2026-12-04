import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:newton-nilpotent",
  "uses": [
    "thm:newton-nilpotent"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.existsUnique_nilpotent_sub_and_aeval_eq_zero",
    "validation": "external"
  },
  "of": "thm:newton-nilpotent"
});
