import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:normal-basis",
  "title": "The normal basis theorem",
  "uses": [
    "thm:card-aut"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.normalBasis",
    "validation": "external"
  },
  "proofs": [
    "prf:normal-basis"
  ],
  "tags": [
    "key-result"
  ]
});
