import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:valuation-ring-total",
  "title": "Divisibility in a valuation ring is total",
  "uses": [
    "def:valuation"
  ],
  "lean": {
    "ref": "mathlib:ValuationRing.dvd_total",
    "validation": "external"
  },
  "proofs": [
    "prf:valuation-ring-total"
  ],
  "tags": [
    "key-result"
  ]
});
