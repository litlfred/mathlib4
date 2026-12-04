import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pigeonhole",
  "uses": [
    "thm:pigeonhole"
  ],
  "lean": {
    "ref": "mathlib:Finset.exists_ne_map_eq_of_card_lt_of_maps_to",
    "validation": "external"
  },
  "of": "thm:pigeonhole"
});
