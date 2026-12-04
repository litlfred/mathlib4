import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:minpoly-dvd",
  "uses": [
    "thm:minpoly-dvd"
  ],
  "lean": {
    "ref": "mathlib:minpoly.dvd",
    "validation": "external"
  },
  "of": "thm:minpoly-dvd"
});
