import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:minimal-period-dvd",
  "title": "Periods are multiples of the minimal period",
  "uses": [
    "def:periodic-point"
  ],
  "lean": {
    "ref": "mathlib:Function.IsPeriodicPt.minimalPeriod_dvd",
    "validation": "external"
  },
  "proofs": [
    "prf:minimal-period-dvd"
  ],
  "tags": [
    "key-result"
  ]
});
