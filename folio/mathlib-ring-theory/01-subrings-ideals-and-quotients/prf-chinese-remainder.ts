import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chinese-remainder",
  "uses": [
    "thm:chinese-remainder"
  ],
  "lean": {
    "ref": "mathlib:Ideal.quotientInfRingEquivPiQuotient",
    "validation": "external"
  },
  "of": "thm:chinese-remainder"
});
