import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:lasker",
  "title": "Noetherian modules have primary decompositions",
  "uses": [
    "def:noetherian-ring",
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:Submodule.isLasker",
    "validation": "external"
  },
  "proofs": [
    "prf:lasker"
  ],
  "tags": [
    "key-result"
  ]
});
