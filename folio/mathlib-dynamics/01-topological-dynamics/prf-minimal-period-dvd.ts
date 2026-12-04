import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:minimal-period-dvd",
  "uses": [
    "thm:minimal-period-dvd"
  ],
  "lean": {
    "ref": "mathlib:Function.IsPeriodicPt.minimalPeriod_dvd",
    "validation": "external"
  },
  "of": "thm:minimal-period-dvd"
});
