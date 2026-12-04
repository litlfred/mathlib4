import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:euclid-lemma",
  "uses": [
    "thm:euclid-lemma"
  ],
  "lean": {
    "ref": "mathlib:Nat.Prime.dvd_mul",
    "validation": "external"
  },
  "of": "thm:euclid-lemma"
});
