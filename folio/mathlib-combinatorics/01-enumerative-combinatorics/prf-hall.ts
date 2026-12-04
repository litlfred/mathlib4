import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:hall",
  "uses": [
    "thm:hall"
  ],
  "lean": {
    "ref": "mathlib:Finset.all_card_le_biUnion_card_iff_exists_injective",
    "validation": "external"
  },
  "of": "thm:hall"
});
