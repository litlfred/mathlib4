import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:kraft-mcmillan",
  "title": "Kraft–McMillan inequality",
  "uses": [
    "def:uniquely-decodable",
    "lem:ud-empty"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsUniquelyDecodable.finsetSum_one_div_card_pow_length_le_one",
    "validation": "external"
  },
  "proofs": [
    "prf:kraft-mcmillan"
  ],
  "tags": [
    "key-result"
  ]
});
