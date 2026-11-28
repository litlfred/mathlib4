import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:kraft-mcmillan",
  "uses": [
    "thm:kraft-mcmillan"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsUniquelyDecodable.finsetSum_one_div_card_pow_length_le_one",
    "validation": "external"
  },
  "of": "thm:kraft-mcmillan"
});
