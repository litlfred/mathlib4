import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:swaps-generate",
  "title": "Transpositions generate the symmetric group",
  "uses": [
    "thm:sign-swap"
  ],
  "lean": {
    "ref": "mathlib:Equiv.Perm.closure_isSwap",
    "validation": "external"
  },
  "proofs": [
    "prf:swaps-generate"
  ],
  "tags": [
    "key-result"
  ]
});
