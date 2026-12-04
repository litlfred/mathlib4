import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zeta-two",
  "title": "The Basel problem",
  "uses": [],
  "lean": {
    "ref": "mathlib:riemannZeta_two",
    "validation": "external"
  },
  "proofs": [
    "prf:zeta-two"
  ],
  "tags": [
    "key-result"
  ]
});
