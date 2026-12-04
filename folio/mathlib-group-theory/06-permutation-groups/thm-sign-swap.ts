import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sign-swap",
  "title": "A transposition has sign $-1$",
  "uses": [
    "def:sign-of-permutation"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.sign_swap",
    "validation": "external"
  },
  "proofs": [
    "prf:sign-swap"
  ],
  "tags": [
    "key-result"
  ]
});
