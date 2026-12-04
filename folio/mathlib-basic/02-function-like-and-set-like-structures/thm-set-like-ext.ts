import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:set-like-ext",
  "title": "Extensionality for set-like types",
  "uses": [
    "def:set-like"
  ],
  "lean": {
    "ref": "mathlib:SetLike.ext",
    "validation": "external"
  },
  "proofs": [
    "prf:set-like-ext"
  ],
  "tags": [
    "key-result"
  ]
});
