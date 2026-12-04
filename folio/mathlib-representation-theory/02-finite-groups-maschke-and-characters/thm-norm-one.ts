import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:norm-one",
  "title": "Irreducibility is detected by the character",
  "uses": [
    "thm:orthonormal",
    "thm:maschke"
  ],
  "lean": {
    "ref": "mathlib:FDRep.simple_iff_char_is_norm_one",
    "validation": "external"
  },
  "proofs": [
    "prf:norm-one"
  ],
  "tags": [
    "key-result"
  ]
});
