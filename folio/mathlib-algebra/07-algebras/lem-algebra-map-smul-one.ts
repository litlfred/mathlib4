import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:algebra-map-smul-one",
  "title": "The structure map is scalar multiplication of one",
  "uses": [
    "def:algebra"
  ],
  "lean": {
    "ref": "mathlib:Algebra.algebraMap_eq_smul_one",
    "validation": "external"
  }
});
