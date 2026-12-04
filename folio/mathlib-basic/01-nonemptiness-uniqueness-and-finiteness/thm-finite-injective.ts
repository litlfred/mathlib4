import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finite-injective",
  "title": "Finiteness passes along injections",
  "uses": [
    "def:finite"
  ],
  "lean": {
    "ref": "mathlib:Finite.of_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:finite-injective"
  ],
  "tags": [
    "key-result"
  ]
});
