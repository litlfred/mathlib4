import { definition } from "../../schema/builders";

export default definition({
  "label": "def:injective",
  "title": "injective function",
  "defines": [
    "injective"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Function.Injective",
    "validation": "external"
  }
});
