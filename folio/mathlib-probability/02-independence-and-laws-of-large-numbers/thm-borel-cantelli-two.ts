import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:borel-cantelli-two",
  "title": "The second Borel–Cantelli lemma",
  "uses": [
    "def:independent"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.measure_limsup_eq_one",
    "validation": "external"
  }
});
