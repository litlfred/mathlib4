import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hopkins-levitzki",
  "title": "Artinian rings are the Noetherian rings of dimension zero",
  "uses": [
    "def:noetherian-ring",
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:isArtinianRing_iff_krullDimLE_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:hopkins-levitzki"
  ],
  "tags": [
    "key-result"
  ]
});
