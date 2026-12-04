import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:beta-lemma",
  "uses": [
    "thm:beta-lemma"
  ],
  "lean": {
    "ref": "mathlib:Nat.beta_unbeta_coe",
    "validation": "external"
  },
  "of": "thm:beta-lemma"
});
