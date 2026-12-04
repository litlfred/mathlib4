import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sylow-count",
  "title": "Sylow’s third theorem",
  "uses": [
    "thm:sylow-conjugate"
  ],
  "lean": {
    "ref": "mathlib:card_sylow_modEq_one",
    "validation": "external"
  },
  "proofs": [
    "prf:sylow-count"
  ],
  "tags": [
    "key-result"
  ]
});
