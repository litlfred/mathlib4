import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cramer-wold",
  "title": "The Cramér–Wold theorem",
  "uses": [
    "thm:clt"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendstoInDistribution_iff_tendstoInDistribution_inner",
    "validation": "external"
  },
  "proofs": [
    "prf:cramer-wold"
  ]
});
