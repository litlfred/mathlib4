import { definition } from "../../schema/builders";

export default definition({
  "label": "def:structure",
  "title": "structure for a language",
  "defines": [
    "structure"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:FirstOrder.Language.Structure",
    "validation": "external"
  }
});
