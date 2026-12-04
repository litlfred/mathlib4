import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rotation-ergodic",
  "uses": [
    "thm:rotation-ergodic"
  ],
  "lean": {
    "ref": "mathlib:AddCircle.ergodic_add_left",
    "validation": "external"
  },
  "of": "thm:rotation-ergodic"
});
