import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:smooth-flat",
  "title": "Smooth algebras are flat",
  "uses": [
    "thm:flat-ideal-criterion",
    "thm:etale-smooth-unramified"
  ],
  "lean": {
    "ref": "mathlib:Algebra.Smooth.flat",
    "validation": "external"
  },
  "proofs": [
    "prf:smooth-flat"
  ],
  "tags": [
    "key-result"
  ]
});
