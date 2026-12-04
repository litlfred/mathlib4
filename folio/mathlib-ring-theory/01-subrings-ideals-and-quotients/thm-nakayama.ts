import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:nakayama",
  "title": "Nakayama’s lemma",
  "uses": [
    "def:maximal-ideal"
  ],
  "lean": {
    "ref": "mathlib:Submodule.eq_bot_of_le_smul_of_le_jacobson_bot",
    "validation": "external"
  },
  "proofs": [
    "prf:nakayama"
  ],
  "tags": [
    "key-result"
  ]
});
