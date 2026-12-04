import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rat-denumerable",
  "title": "The rationals are countably infinite",
  "uses": [
    "def:rat",
    "def:set-countable"
  ],
  "lean": {
    "ref": "mathlib:Rat.instDenumerable",
    "validation": "external"
  },
  "proofs": [
    "prf:rat-denumerable"
  ],
  "tags": [
    "key-result"
  ]
});
