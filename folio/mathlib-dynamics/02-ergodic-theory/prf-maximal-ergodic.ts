import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:maximal-ergodic",
  "uses": [
    "thm:maximal-ergodic"
  ],
  "lean": {
    "ref": "mathlib:mul_measureReal_lt_birkhoffAverageSup_le_integral",
    "validation": "external"
  },
  "of": "thm:maximal-ergodic"
});
