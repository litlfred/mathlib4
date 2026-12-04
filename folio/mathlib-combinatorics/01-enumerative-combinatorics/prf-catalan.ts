import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:catalan",
  "uses": [
    "thm:catalan"
  ],
  "lean": {
    "ref": "mathlib:catalan_eq_centralBinom_div",
    "validation": "external"
  },
  "of": "thm:catalan"
});
