import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pythagorean",
  "title": "Pythagorean triples",
  "uses": [],
  "lean": {
    "ref": "mathlib:PythagoreanTriple.classification",
    "validation": "external"
  },
  "proofs": [
    "prf:pythagorean"
  ],
  "tags": [
    "key-result"
  ]
});
