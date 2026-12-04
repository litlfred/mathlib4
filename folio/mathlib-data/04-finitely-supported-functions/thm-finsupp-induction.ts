import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finsupp-induction",
  "title": "Induction on finitely supported functions",
  "uses": [
    "def:finsupp"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.induction",
    "validation": "external"
  },
  "proofs": [
    "prf:finsupp-induction"
  ],
  "tags": [
    "key-result"
  ]
});
