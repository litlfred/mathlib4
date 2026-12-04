import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ostrowski",
  "title": "Ostrowski’s theorem",
  "uses": [
    "def:padic"
  ],
  "lean": {
    "ref": "mathlib:Rat.AbsoluteValue.equiv_real_or_padic",
    "validation": "external"
  },
  "proofs": [
    "prf:ostrowski"
  ],
  "tags": [
    "key-result"
  ]
});
