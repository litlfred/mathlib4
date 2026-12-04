import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hilbert-basis",
  "uses": [
    "thm:hilbert-basis"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.isNoetherianRing",
    "validation": "external"
  },
  "of": "thm:hilbert-basis"
});
