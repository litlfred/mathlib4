import { definition } from "../../schema/builders";

export default definition({
  "label": "def:kan-complex",
  "title": "Kan complexes and quasicategories",
  "defines": [
    "kan-complex"
  ],
  "uses": [
    "def:horn"
  ],
  "lean": {
    "ref": "mathlib:SSet.KanComplex",
    "validation": "external"
  }
});
