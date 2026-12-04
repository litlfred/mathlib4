import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:borel-cantelli",
  "title": "The Borel–Cantelli lemma",
  "uses": [
    "thm:countable-additivity"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.measure_limsup_atTop_eq_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:borel-cantelli"
  ],
  "tags": [
    "key-result"
  ]
});
