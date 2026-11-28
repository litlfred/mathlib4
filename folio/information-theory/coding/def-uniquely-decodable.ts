import { definition } from "../../schema/builders";

export default definition({
  "label": "def:uniquely-decodable",
  "title": "Uniquely decodable code",
  "uses": [
    "prose:coding-purpose"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsUniquelyDecodable",
    "validation": "external"
  }
});
