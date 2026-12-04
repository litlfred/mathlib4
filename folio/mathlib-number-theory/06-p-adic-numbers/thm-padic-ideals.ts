import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:padic-ideals",
  "title": "Ideals of the $p$-adic integers",
  "uses": [
    "def:padic"
  ],
  "lean": {
    "ref": "mathlib:PadicInt.ideal_eq_span_pow_p",
    "validation": "external"
  },
  "proofs": [
    "prf:padic-ideals"
  ],
  "tags": [
    "key-result"
  ]
});
