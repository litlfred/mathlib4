import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jordan-chevalley",
  "title": "The Jordan–Chevalley decomposition",
  "uses": [
    "thm:eigenvalue-exists"
  ],
  "lean": {
    "ref": "mathlib:Module.End.exists_isNilpotent_isSemisimple",
    "validation": "external"
  },
  "proofs": [
    "prf:jordan-chevalley"
  ],
  "tags": [
    "key-result"
  ]
});
