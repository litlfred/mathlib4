import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nielsen-schreier",
  "title": "The Nielsen–Schreier theorem",
  "uses": [
    "thm:free-lift"
  ],
  "lean": {
    "ref": "mathlib:subgroupIsFreeOfIsFree",
    "validation": "external"
  },
  "proofs": [
    "prf:nielsen-schreier"
  ],
  "tags": [
    "key-result"
  ]
});
