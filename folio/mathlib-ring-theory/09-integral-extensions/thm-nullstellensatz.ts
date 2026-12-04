import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nullstellensatz",
  "title": "Hilbert’s Nullstellensatz",
  "uses": [
    "thm:noether-normalization",
    "def:maximal-ideal"
  ],
  "lean": {
    "ref": "mathlib:MvPolynomial.vanishingIdeal_zeroLocus_eq_radical",
    "validation": "external"
  },
  "proofs": [
    "prf:nullstellensatz"
  ],
  "tags": [
    "key-result"
  ]
});
