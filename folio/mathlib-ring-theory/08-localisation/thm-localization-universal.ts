import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:localization-universal",
  "title": "The universal property of localisation",
  "uses": [
    "def:localization"
  ],
  "lean": {
    "ref": "mathlib:IsLocalization.lift",
    "validation": "external"
  },
  "proofs": [
    "prf:localization-universal"
  ],
  "tags": [
    "key-result"
  ]
});
