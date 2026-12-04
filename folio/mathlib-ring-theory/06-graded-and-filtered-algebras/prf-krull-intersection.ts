import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:krull-intersection",
  "uses": [
    "thm:krull-intersection"
  ],
  "lean": {
    "ref": "mathlib:Ideal.iInf_pow_eq_bot_of_isLocalRing",
    "validation": "external"
  },
  "of": "thm:krull-intersection"
});
