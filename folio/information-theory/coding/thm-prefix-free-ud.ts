import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:prefix-free-ud",
  "title": "Prefix-free codes are uniquely decodable",
  "uses": [
    "def:prefix-free",
    "lem:ud-empty"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsPrefixFree.isUniquelyDecodable",
    "validation": "external"
  },
  "proofs": [
    "prf:prefix-free-ud"
  ],
  "tags": [
    "key-result"
  ]
});
