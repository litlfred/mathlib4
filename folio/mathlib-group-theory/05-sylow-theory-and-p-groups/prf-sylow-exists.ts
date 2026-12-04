import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sylow-exists",
  "uses": [
    "thm:sylow-exists"
  ],
  "lean": {
    "ref": "mathlib:Sylow.exists_subgroup_card_pow_prime",
    "validation": "external"
  },
  "of": "thm:sylow-exists"
});
