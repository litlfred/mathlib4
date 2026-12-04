import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:unique-factorisation",
  "title": "Uniqueness of prime factorisation",
  "uses": [
    "thm:euclid-lemma",
    "def:list-perm"
  ],
  "lean": {
    "ref": "mathlib:Nat.primeFactorsList_unique",
    "validation": "external"
  },
  "proofs": [
    "prf:unique-factorisation"
  ],
  "tags": [
    "key-result"
  ]
});
