import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:union-decode",
  "title": "Countable unions as unions over $\\mathbb{N}$",
  "uses": [
    "thm:encode-injective"
  ],
  "lean": {
    "ref": "mathlib:Encodable.iUnion_decode₂",
    "validation": "external"
  },
  "proofs": [
    "prf:union-decode"
  ],
  "tags": [
    "key-result"
  ]
});
