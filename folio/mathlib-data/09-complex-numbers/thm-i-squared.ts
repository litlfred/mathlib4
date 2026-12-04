import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:i-squared",
  "title": "The imaginary unit squares to minus one",
  "uses": [
    "def:complex"
  ],
  "lean": {
    "ref": "mathlib:Complex.I_sq",
    "validation": "external"
  },
  "proofs": [
    "prf:i-squared"
  ],
  "tags": [
    "key-result"
  ]
});
