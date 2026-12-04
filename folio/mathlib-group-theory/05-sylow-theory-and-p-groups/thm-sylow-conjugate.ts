import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sylow-conjugate",
  "title": "Sylow’s second theorem",
  "uses": [
    "def:sylow-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Sylow.isPretransitive_of_finite",
    "validation": "external"
  },
  "proofs": [
    "prf:sylow-conjugate"
  ],
  "tags": [
    "key-result"
  ]
});
