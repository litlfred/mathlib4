import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fermat-little",
  "uses": [
    "thm:fermat-little"
  ],
  "lean": {
    "ref": "mathlib:ZMod.pow_card_sub_one_eq_one",
    "validation": "external"
  },
  "of": "thm:fermat-little"
});
