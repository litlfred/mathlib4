import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:linear-growth",
  "uses": [
    "thm:linear-growth"
  ],
  "lean": {
    "ref": "mathlib:Finset.add_one_le_card_pow",
    "validation": "external"
  },
  "of": "thm:linear-growth"
});
