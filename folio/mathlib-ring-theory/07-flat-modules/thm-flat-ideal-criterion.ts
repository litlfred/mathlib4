import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:flat-ideal-criterion",
  "title": "The ideal criterion for flatness",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:Module.Flat.iff_rTensor_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:flat-ideal-criterion"
  ],
  "tags": [
    "key-result"
  ]
});
