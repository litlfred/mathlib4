import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:smul-add",
  "title": "Distributivity of scalar multiplication",
  "uses": [
    "def:module"
  ],
  "lean": {
    "ref": "mathlib:smul_add",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
