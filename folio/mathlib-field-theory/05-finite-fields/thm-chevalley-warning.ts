import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chevalley-warning",
  "title": "The Chevalley–Warning theorem",
  "uses": [
    "thm:fermat"
  ],
  "lean": {
    "ref": "mathlib:char_dvd_card_solutions_of_sum_lt",
    "validation": "external"
  },
  "proofs": [
    "prf:chevalley-warning"
  ],
  "tags": [
    "key-result"
  ]
});
