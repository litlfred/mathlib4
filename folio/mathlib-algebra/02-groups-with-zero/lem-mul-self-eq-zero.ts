import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:mul-self-eq-zero",
  "title": "No nonzero nilpotents of order two",
  "uses": [
    "def:group-with-zero"
  ],
  "lean": {
    "ref": "mathlib:mul_self_eq_zero",
    "validation": "external"
  }
});
