import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:block-mul",
  "title": "Block matrices multiply blockwise",
  "uses": [
    "thm:matrix-mul-assoc"
  ],
  "lean": {
    "ref": "mathlib:Matrix.fromBlocks_multiply",
    "validation": "external"
  },
  "proofs": [
    "prf:block-mul"
  ],
  "tags": [
    "key-result"
  ]
});
