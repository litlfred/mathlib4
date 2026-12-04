import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fermat-little",
  "title": "Fermat little theorem",
  "uses": [
    "def:zmod",
    "def:nat-prime"
  ],
  "lean": {
    "ref": "mathlib:ZMod.pow_card_sub_one_eq_one",
    "validation": "external"
  },
  "proofs": [
    "prf:fermat-little"
  ],
  "tags": [
    "key-result"
  ]
});
