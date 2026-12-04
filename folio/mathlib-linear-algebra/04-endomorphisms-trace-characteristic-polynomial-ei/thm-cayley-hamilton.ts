import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cayley-hamilton",
  "title": "The Cayley–Hamilton theorem",
  "uses": [
    "def:char-poly",
    "thm:adjugate"
  ],
  "lean": {
    "ref": "mathlib:Matrix.aeval_self_charpoly",
    "validation": "external"
  },
  "proofs": [
    "prf:cayley-hamilton"
  ],
  "tags": [
    "key-result"
  ]
});
