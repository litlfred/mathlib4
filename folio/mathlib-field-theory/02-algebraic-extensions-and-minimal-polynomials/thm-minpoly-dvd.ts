import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:minpoly-dvd",
  "title": "The minimal polynomial divides every annihilating polynomial",
  "uses": [
    "def:minimal-polynomial"
  ],
  "lean": {
    "ref": "mathlib:minpoly.dvd",
    "validation": "external"
  },
  "proofs": [
    "prf:minpoly-dvd"
  ],
  "tags": [
    "key-result"
  ]
});
