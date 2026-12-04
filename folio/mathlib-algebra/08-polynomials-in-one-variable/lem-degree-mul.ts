import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:degree-mul",
  "title": "Degree of a product",
  "uses": [
    "def:polynomial"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.degree_mul",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});
