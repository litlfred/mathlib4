import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:power-series-units",
  "uses": [
    "thm:power-series-units"
  ],
  "lean": {
    "ref": "mathlib:PowerSeries.isUnit_iff_constantCoeff",
    "validation": "external"
  },
  "of": "thm:power-series-units"
});
