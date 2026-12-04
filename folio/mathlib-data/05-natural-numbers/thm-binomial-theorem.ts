import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:binomial-theorem",
  "title": "The binomial theorem",
  "uses": [
    "def:nat-prime"
  ],
  "lean": {
    "ref": "mathlib:add_pow",
    "validation": "external"
  },
  "proofs": [
    "prf:binomial-theorem"
  ],
  "tags": [
    "key-result"
  ]
});
