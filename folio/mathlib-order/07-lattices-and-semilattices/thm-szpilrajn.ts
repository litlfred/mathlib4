import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:szpilrajn",
  "title": "Szpilrajn’s extension theorem",
  "uses": [
    "def:lattice"
  ],
  "lean": {
    "ref": "mathlib:extend_partialOrder",
    "validation": "external"
  },
  "proofs": [
    "prf:szpilrajn"
  ],
  "tags": [
    "key-result"
  ]
});
