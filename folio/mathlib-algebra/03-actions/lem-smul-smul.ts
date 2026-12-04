import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:smul-smul",
  "title": "Compatibility of an action",
  "uses": [
    "def:mul-action"
  ],
  "lean": {
    "ref": "mathlib:smul_smul",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
