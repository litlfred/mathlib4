import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eckmann-hilton",
  "title": "The Eckmann–Hilton argument",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:EckmannHilton.mul_comm",
    "validation": "external"
  },
  "proofs": [
    "prf:eckmann-hilton"
  ],
  "tags": [
    "key-result"
  ]
});
