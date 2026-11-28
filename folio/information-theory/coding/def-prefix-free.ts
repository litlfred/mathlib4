import { definition } from "../../schema/builders";

export default definition({
  "label": "def:prefix-free",
  "title": "Prefix-free code",
  "uses": [
    "def:uniquely-decodable"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsPrefixFree",
    "validation": "external"
  }
});
