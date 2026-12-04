import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:localization-flat",
  "title": "Localisations are flat",
  "uses": [
    "def:localization",
    "thm:flat-ideal-criterion"
  ],
  "lean": {
    "ref": "mathlib:Localization.flat",
    "validation": "external"
  },
  "proofs": [
    "prf:localization-flat"
  ],
  "tags": [
    "key-result"
  ]
});
