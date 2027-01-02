import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-iunion-mul",
  "title": "Product of a union",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.iUnion_mul",
    "validation": "external"
  }
});
