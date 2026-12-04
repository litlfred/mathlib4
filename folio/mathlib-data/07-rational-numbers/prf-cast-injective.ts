import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cast-injective",
  "uses": [
    "thm:cast-injective"
  ],
  "lean": {
    "ref": "mathlib:Rat.cast_injective",
    "validation": "external"
  },
  "of": "thm:cast-injective"
});
