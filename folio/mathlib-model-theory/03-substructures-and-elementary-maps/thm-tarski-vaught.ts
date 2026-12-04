import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:tarski-vaught",
  "title": "The Tarski–Vaught test",
  "uses": [
    "def:structure"
  ],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Substructure.isElementary_of_exists",
    "validation": "external"
  },
  "proofs": [
    "prf:tarski-vaught"
  ],
  "tags": [
    "key-result"
  ]
});
