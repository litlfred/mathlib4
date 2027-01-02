import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:ga-smul-inv-smul",
  "title": "Cancelling a group element",
  "uses": [
    "def:ga-mul-action"
  ],
  "lean": {
    "ref": "mathlib:smul_inv_smul",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
