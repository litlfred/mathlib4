import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:newton-nilpotent",
  "title": "Newton's method lifts roots along nilpotents",
  "uses": [],
  "lean": {
    "ref": "mathlib:Polynomial.existsUnique_nilpotent_sub_and_aeval_eq_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:newton-nilpotent"
  ],
  "tags": [
    "key-result"
  ]
});
