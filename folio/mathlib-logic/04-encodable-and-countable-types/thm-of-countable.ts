import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:of-countable",
  "title": "Countable types are encodable",
  "uses": [
    "def:countable",
    "thm:encode-injective"
  ],
  "lean": {
    "ref": "mathlib:Encodable.ofCountable",
    "validation": "external"
  },
  "proofs": [
    "prf:of-countable"
  ],
  "tags": [
    "key-result"
  ]
});
