import { definition } from "../../schema/builders";

export default definition({
  "label": "def:equiv-like",
  "title": "Equivalence-like types",
  "defines": [
    "equiv-like"
  ],
  "uses": [
    "def:dfun-like"
  ],
  "lean": {
    "ref": "mathlib:EquivLike",
    "validation": "external"
  }
});
