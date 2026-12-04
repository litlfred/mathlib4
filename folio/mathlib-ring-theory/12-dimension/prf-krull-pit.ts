import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:krull-pit",
  "uses": [
    "thm:krull-pit"
  ],
  "lean": {
    "ref": "mathlib:Ideal.height_le_one_of_isPrincipal_of_mem_minimalPrimes",
    "validation": "external"
  },
  "of": "thm:krull-pit"
});
