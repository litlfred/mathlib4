import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pigeonhole",
  "uses": [
    "thm:pigeonhole"
  ],
  "lean": {
    "ref": "mathlib:Finset.exists_lt_card_fiber_of_mul_lt_card_of_maps_to",
    "validation": "external"
  },
  "of": "thm:pigeonhole"
});
