import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:ud-empty",
  "title": "No empty codeword",
  "uses": [
    "def:uniquely-decodable"
  ],
  "lean": {
    "ref": "mathlib:InformationTheory.IsUniquelyDecodable.epsilon_notMem",
    "validation": "external"
  },
  "proofs": [
    "prf:ud-empty"
  ]
});
