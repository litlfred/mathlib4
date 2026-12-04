import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:complex-ext",
  "title": "Complex numbers are determined by two coordinates",
  "uses": [
    "def:complex"
  ],
  "lean": {
    "ref": "mathlib:Complex.ext",
    "validation": "external"
  },
  "proofs": [
    "prf:complex-ext"
  ],
  "tags": [
    "key-result"
  ]
});
