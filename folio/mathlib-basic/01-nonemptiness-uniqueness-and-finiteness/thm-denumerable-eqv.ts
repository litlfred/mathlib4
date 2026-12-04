import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:denumerable-eqv",
  "title": "Denumerable types are copies of the natural numbers",
  "uses": [
    "def:denumerable"
  ],
  "lean": {
    "ref": "mathlib:Denumerable.eqv",
    "validation": "external"
  },
  "proofs": [
    "prf:denumerable-eqv"
  ],
  "tags": [
    "key-result"
  ]
});
