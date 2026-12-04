import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:row-column-rank",
  "uses": [
    "thm:row-column-rank"
  ],
  "lean": {
    "ref": "mathlib:Matrix.rank_transpose",
    "validation": "external"
  },
  "of": "thm:row-column-rank"
});
