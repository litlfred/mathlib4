import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ruzsa-triangle",
  "title": "The Ruzsa triangle inequality",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.ruzsa_triangle_inequality_div_div_div",
    "validation": "external"
  },
  "proofs": [
    "prf:ruzsa-triangle"
  ],
  "tags": [
    "key-result"
  ]
});
