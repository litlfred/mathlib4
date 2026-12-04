import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:mul-inv-cancel0",
  "title": "Inverses of nonzero elements",
  "uses": [
    "def:group-with-zero"
  ],
  "lean": {
    "ref": "mathlib:mul_inv_cancel₀",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
