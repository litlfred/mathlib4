import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dfun-like-ext",
  "title": "Extensionality for function-like types",
  "uses": [
    "def:dfun-like"
  ],
  "lean": {
    "ref": "mathlib:DFunLike.ext",
    "validation": "external"
  },
  "proofs": [
    "prf:dfun-like-ext"
  ],
  "tags": [
    "key-result"
  ]
});
