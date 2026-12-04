import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:equiv-fun-on-finite",
  "title": "On a finite type every function is finitely supported",
  "uses": [
    "def:finsupp"
  ],
  "lean": {
    "ref": "mathlib:Finsupp.equivFunOnFinite",
    "validation": "external"
  },
  "proofs": [
    "prf:equiv-fun-on-finite"
  ],
  "tags": [
    "key-result"
  ]
});
