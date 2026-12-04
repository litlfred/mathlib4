import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:catalan",
  "title": "The closed form of the Catalan numbers",
  "uses": [
    "def:catalan-number"
  ],
  "lean": {
    "ref": "mathlib:catalan_eq_centralBinom_div",
    "validation": "external"
  },
  "proofs": [
    "prf:catalan"
  ],
  "tags": [
    "key-result"
  ]
});
