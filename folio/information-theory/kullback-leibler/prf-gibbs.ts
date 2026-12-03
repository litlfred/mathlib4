import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:gibbs",
  "uses": [
    "thm:gibbs"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.klDiv_eq_zero_iff",
    "validation": "external"
  },
  "of": "thm:gibbs"
});
