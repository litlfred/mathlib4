import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:local-zero",
  "uses": [
    "thm:local-zero"
  ],
  "lean": {
    "ref": "mathlib:eq_zero_of_localization",
    "validation": "external"
  },
  "of": "thm:local-zero"
});
