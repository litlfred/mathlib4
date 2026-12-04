import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:grothendieck-injective",
  "uses": [
    "thm:grothendieck-injective"
  ],
  "lean": {
    "ref": "mathlib:Algebra.GrothendieckGroup.of_injective",
    "validation": "external"
  },
  "of": "thm:grothendieck-injective"
});
