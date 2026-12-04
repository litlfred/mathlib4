import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eisenstein-modular",
  "title": "Eisenstein series are modular forms",
  "uses": [],
  "lean": {
    "ref": "mathlib:ModularForm.eisensteinSeriesMF",
    "validation": "external"
  },
  "proofs": [
    "prf:eisenstein-modular"
  ],
  "tags": [
    "key-result"
  ]
});
