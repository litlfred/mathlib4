import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:sylow-conjugate",
  "uses": [
    "thm:sylow-conjugate"
  ],
  "lean": {
    "ref": "mathlib:Sylow.isPretransitive_of_finite",
    "validation": "external"
  },
  "of": "thm:sylow-conjugate"
});
