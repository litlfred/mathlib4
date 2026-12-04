import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finite-injective",
  "uses": [
    "thm:finite-injective"
  ],
  "lean": {
    "ref": "mathlib:Finite.of_injective",
    "validation": "external"
  },
  "of": "thm:finite-injective"
});
