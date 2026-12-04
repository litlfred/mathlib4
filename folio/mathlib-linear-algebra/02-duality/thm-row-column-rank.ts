import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:row-column-rank",
  "title": "Row rank equals column rank",
  "uses": [
    "thm:annihilator-dim"
  ],
  "lean": {
    "ref": "mathlib:Matrix.rank_transpose",
    "validation": "external"
  },
  "proofs": [
    "prf:row-column-rank"
  ],
  "tags": [
    "key-result"
  ]
});
