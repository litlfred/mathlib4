import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:regularity",
  "title": "Szemerédi’s regularity lemma",
  "uses": [
    "def:simple-graph"
  ],
  "lean": {
    "ref": "mathlib:szemeredi_regularity",
    "validation": "external"
  },
  "proofs": [
    "prf:regularity"
  ],
  "tags": [
    "key-result"
  ]
});
