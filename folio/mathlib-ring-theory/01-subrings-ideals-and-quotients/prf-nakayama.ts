import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:nakayama",
  "uses": [
    "thm:nakayama"
  ],
  "lean": {
    "ref": "mathlib:Submodule.eq_bot_of_le_smul_of_le_jacobson_bot",
    "validation": "external"
  },
  "of": "thm:nakayama"
});
