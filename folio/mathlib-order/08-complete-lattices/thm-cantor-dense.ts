import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cantor-dense",
  "title": "Cantor’s back-and-forth theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Order.iso_of_countable_dense",
    "validation": "external"
  },
  "proofs": [
    "prf:cantor-dense"
  ],
  "tags": [
    "key-result"
  ]
});
