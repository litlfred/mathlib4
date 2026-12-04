import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sylow-exists",
  "title": "Sylow’s first theorem",
  "uses": [
    "thm:cauchy",
    "def:sylow-subgroup"
  ],
  "lean": {
    "ref": "mathlib:Sylow.exists_subgroup_card_pow_prime",
    "validation": "external"
  },
  "proofs": [
    "prf:sylow-exists"
  ],
  "tags": [
    "key-result"
  ]
});
