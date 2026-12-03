import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:prefix-free-ud",
  "uses": [
    "thm:prefix-free-ud"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsPrefixFree.isUniquelyDecodable",
    "validation": "external"
  },
  "of": "thm:prefix-free-ud"
});
