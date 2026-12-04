import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:independent-le-span",
  "title": "Independent families are no larger than spanning sets",
  "uses": [
    "def:linear-independence",
    "def:span"
  ],
  "lean": {
    "ref": "mathlib:linearIndependent_le_span",
    "validation": "external"
  },
  "proofs": [
    "prf:independent-le-span"
  ],
  "tags": [
    "key-result"
  ]
});
