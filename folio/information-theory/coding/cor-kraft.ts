import { corollary } from "../../schema/builders";

export default corollary({
  "label": "cor:kraft",
  "title": "Kraft's inequality",
  "uses": [
    "thm:kraft-mcmillan",
    "thm:prefix-free-ud"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsPrefixFree.finsetSum_one_div_card_pow_length_le_one",
    "validation": "external"
  },
  "proofs": [
    "prf:kraft"
  ],
  "tags": [
    "key-result"
  ]
});
