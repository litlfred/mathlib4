import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:complete-henselian",
  "title": "Complete local rings are Henselian",
  "uses": [
    "def:ideal"
  ],
  "lean": {
    "ref": "mathlib:IsAdicComplete.henselianRing",
    "validation": "external"
  },
  "proofs": [
    "prf:complete-henselian"
  ],
  "tags": [
    "key-result"
  ]
});
