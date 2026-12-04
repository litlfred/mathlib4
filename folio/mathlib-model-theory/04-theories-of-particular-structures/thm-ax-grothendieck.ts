import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ax-grothendieck",
  "title": "The Ax–Grothendieck theorem",
  "uses": [
    "thm:lefschetz"
  ],
  "lean": {
    "ref": "mathlib:ax_grothendieck_univ",
    "validation": "external"
  },
  "proofs": [
    "prf:ax-grothendieck"
  ],
  "tags": [
    "key-result"
  ]
});
