import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:eisenstein",
  "title": "Eisenstein’s criterion",
  "uses": [
    "def:prime-ideal"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.irreducible_of_eisenstein_criterion",
    "validation": "external"
  },
  "proofs": [
    "prf:eisenstein"
  ],
  "tags": [
    "key-result"
  ]
});
