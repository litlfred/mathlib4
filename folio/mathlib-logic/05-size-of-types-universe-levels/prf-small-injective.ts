import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:small-injective",
  "uses": [
    "thm:small-injective"
  ],
  "lean": {
    "ref": "mathlib:small_of_injective",
    "validation": "external"
  },
  "of": "thm:small-injective"
});
