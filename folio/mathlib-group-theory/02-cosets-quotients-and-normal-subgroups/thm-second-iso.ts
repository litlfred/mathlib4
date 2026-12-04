import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:second-iso",
  "title": "The second isomorphism theorem",
  "uses": [
    "thm:first-iso"
  ],
  "lean": {
    "ref": "mathlib:QuotientGroup.quotientInfEquivProdNormalQuotient",
    "validation": "external"
  },
  "proofs": [
    "prf:second-iso"
  ],
  "tags": [
    "key-result"
  ]
});
