import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:krull-intersection",
  "title": "Krull’s intersection theorem",
  "uses": [
    "thm:artin-rees",
    "thm:nakayama"
  ],
  "lean": {
    "ref": "mathlib:Ideal.iInf_pow_eq_bot_of_isLocalRing",
    "validation": "external"
  },
  "proofs": [
    "prf:krull-intersection"
  ],
  "tags": [
    "key-result"
  ]
});
