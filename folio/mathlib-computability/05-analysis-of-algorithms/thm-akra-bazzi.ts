import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:akra-bazzi",
  "title": "The Akra–Bazzi theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:AkraBazziRecurrence.isTheta_asympBound",
    "validation": "external"
  },
  "proofs": [
    "prf:akra-bazzi"
  ],
  "tags": [
    "key-result"
  ]
});
