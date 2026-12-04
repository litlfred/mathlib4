import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-fun",
  "title": "The number of functions",
  "uses": [
    "def:fintype"
  ],
  "lean": {
    "ref": "mathlib:Fintype.card_fun",
    "validation": "external"
  },
  "proofs": [
    "prf:card-fun"
  ],
  "tags": [
    "key-result"
  ]
});
