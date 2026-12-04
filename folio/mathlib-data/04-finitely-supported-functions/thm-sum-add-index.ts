import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sum-add-index",
  "title": "Sums over the support are additive",
  "uses": [
    "thm:finsupp-induction"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.prod_add_index'",
    "validation": "external"
  },
  "proofs": [
    "prf:sum-add-index"
  ],
  "tags": [
    "key-result"
  ]
});
