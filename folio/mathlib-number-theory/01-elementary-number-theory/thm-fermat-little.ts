import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fermat-little",
  "title": "Fermat’s little theorem",
  "uses": [],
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
