import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:stonean-equivalence",
  "uses": [
    "thm:stonean-equivalence"
  ],
  "lean": {
    "ref": "mathlib:Condensed.StoneanCompHaus.equivalence",
    "validation": "external"
  },
  "of": "thm:stonean-equivalence"
});
