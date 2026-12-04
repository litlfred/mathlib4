import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:luroth",
  "title": "Lüroth’s theorem",
  "uses": [
    "def:intermediate-field"
  ],
  "lean": {
    "ref": "mathlib:RatFunc.Luroth.eq_adjoin_generator",
    "validation": "external"
  },
  "proofs": [
    "prf:luroth"
  ],
  "tags": [
    "key-result"
  ]
});
