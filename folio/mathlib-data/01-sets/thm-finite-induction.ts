import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finite-induction",
  "title": "Induction on finite sets",
  "uses": [
    "def:set-finite"
  ],
  "lean": {
    "ref": "mathlib:Set.Finite.induction_on",
    "validation": "external"
  },
  "proofs": [
    "prf:finite-induction"
  ],
  "tags": [
    "key-result"
  ]
});
