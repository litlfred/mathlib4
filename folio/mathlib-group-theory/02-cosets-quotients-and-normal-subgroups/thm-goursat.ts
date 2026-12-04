import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:goursat",
  "title": "Goursat’s lemma",
  "uses": [
    "thm:first-iso"
  ],
  "lean": {
    "ref": "mathlib:Subgroup.goursat",
    "validation": "external"
  },
  "proofs": [
    "prf:goursat"
  ],
  "tags": [
    "key-result"
  ]
});
