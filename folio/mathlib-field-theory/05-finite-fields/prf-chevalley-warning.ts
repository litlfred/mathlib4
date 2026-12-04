import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chevalley-warning",
  "uses": [
    "thm:chevalley-warning"
  ],
  "lean": {
    "ref": "mathlib:char_dvd_card_solutions_of_sum_lt",
    "validation": "external"
  },
  "of": "thm:chevalley-warning"
});
