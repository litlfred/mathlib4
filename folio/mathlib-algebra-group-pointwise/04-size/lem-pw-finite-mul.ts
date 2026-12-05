import { lemma } from "../../schema/builders";

export default lemma({
  "label": "lem:pw-finite-mul",
  "title": "Finiteness of products",
  "uses": [
    "def:pw-set-mul"
  ],
  "lean": {
    "ref": "mathlib:Set.Finite.mul",
    "validation": "external"
  }
});
