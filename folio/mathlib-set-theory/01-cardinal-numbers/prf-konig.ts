import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:konig",
  "uses": [
    "thm:konig"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.sum_lt_prod",
    "validation": "external"
  },
  "of": "thm:konig"
});
