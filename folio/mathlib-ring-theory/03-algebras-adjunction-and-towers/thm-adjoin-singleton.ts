import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:adjoin-singleton",
  "title": "Adjoining one element is evaluating polynomials",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:Algebra.adjoin_singleton_eq_range_aeval",
    "validation": "external"
  },
  "proofs": [
    "prf:adjoin-singleton"
  ],
  "tags": [
    "key-result"
  ]
});
