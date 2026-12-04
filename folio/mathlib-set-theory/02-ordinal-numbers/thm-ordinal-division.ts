import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ordinal-division",
  "title": "Division with remainder for ordinals",
  "uses": [
    "def:ordinal"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.div_add_mod",
    "validation": "external"
  },
  "proofs": [
    "prf:ordinal-division"
  ],
  "tags": [
    "key-result"
  ]
});
