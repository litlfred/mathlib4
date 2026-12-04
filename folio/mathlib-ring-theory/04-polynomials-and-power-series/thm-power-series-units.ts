import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:power-series-units",
  "title": "Units of a power series ring",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:PowerSeries.isUnit_iff_constantCoeff",
    "validation": "external"
  },
  "proofs": [
    "prf:power-series-units"
  ],
  "tags": [
    "key-result"
  ]
});
