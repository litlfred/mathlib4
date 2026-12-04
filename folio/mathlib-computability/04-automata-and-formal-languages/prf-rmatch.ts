import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rmatch",
  "uses": [
    "thm:rmatch"
  ],
  "lean": {
    "ref": "mathlib:RegularExpression.rmatch_iff_matches'",
    "validation": "external"
  },
  "of": "thm:rmatch"
});
