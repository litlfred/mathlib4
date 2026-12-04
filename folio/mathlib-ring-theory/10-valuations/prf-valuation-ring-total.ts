import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:valuation-ring-total",
  "uses": [
    "thm:valuation-ring-total"
  ],
  "lean": {
    "ref": "mathlib:ValuationRing.dvd_total",
    "validation": "external"
  },
  "of": "thm:valuation-ring-total"
});
