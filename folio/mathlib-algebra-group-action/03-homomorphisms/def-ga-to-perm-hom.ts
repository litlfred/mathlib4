import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ga-to-perm-hom",
  "title": "Permutation representation",
  "defines": [
    "permutation-representation"
  ],
  "uses": [
    "def:ga-mul-action"
  ],
  "lean": {
    "ref": "mathlib:MulAction.toPermHom",
    "validation": "external"
  }
});
