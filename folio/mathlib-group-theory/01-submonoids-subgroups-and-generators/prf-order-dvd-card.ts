import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:order-dvd-card",
  "uses": [
    "thm:order-dvd-card"
  ],
  "lean": {
    "ref": "mathlib:orderOf_dvd_card",
    "validation": "external"
  },
  "of": "thm:order-dvd-card"
});
