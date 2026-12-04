import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zmod-zero-iff",
  "title": "Vanishing in the integers modulo n",
  "uses": [
    "def:zmod"
  ],
  "lean": {
    "ref": "mathlib:ZMod.intCast_zmod_eq_zero_iff_dvd",
    "validation": "external"
  },
  "proofs": [
    "prf:zmod-zero-iff"
  ],
  "tags": [
    "key-result"
  ]
});
