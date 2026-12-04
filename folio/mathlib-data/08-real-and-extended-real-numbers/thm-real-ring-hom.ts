import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:real-ring-hom",
  "title": "The real numbers have no nontrivial ring endomorphisms",
  "uses": [
    "thm:real-complete"
  ],
  "lean": {
    "ref": "mathlib:Real.RingHom.unique",
    "validation": "external"
  },
  "proofs": [
    "prf:real-ring-hom"
  ],
  "tags": [
    "key-result"
  ]
});
