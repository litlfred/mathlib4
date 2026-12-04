import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hensel",
  "title": "Hensel’s lemma",
  "uses": [
    "def:padic"
  ],
  "lean": {
    "ref": "mathlib:hensels_lemma",
    "validation": "external"
  },
  "proofs": [
    "prf:hensel"
  ],
  "tags": [
    "key-result"
  ]
});
