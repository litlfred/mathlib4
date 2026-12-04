import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sylow-count",
  "uses": [
    "thm:sylow-count"
  ],
  "lean": {
    "ref": "mathlib:card_sylow_modEq_one",
    "validation": "external"
  },
  "of": "thm:sylow-count"
});
