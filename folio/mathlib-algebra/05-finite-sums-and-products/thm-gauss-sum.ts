import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gauss-sum",
  "title": "Gauss's summation formula",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.sum_range_id_mul_two",
    "validation": "external"
  },
  "proofs": [
    "prf:gauss-sum"
  ],
  "tags": [
    "key-result"
  ]
});
