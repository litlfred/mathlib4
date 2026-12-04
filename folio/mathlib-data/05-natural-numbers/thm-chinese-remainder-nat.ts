import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chinese-remainder-nat",
  "title": "The Chinese remainder theorem",
  "uses": [
    "thm:euclid-lemma"
  ],
  "lean": {
    "ref": "mathlib:Nat.chineseRemainder",
    "validation": "external"
  },
  "proofs": [
    "prf:chinese-remainder-nat"
  ],
  "tags": [
    "key-result"
  ]
});
