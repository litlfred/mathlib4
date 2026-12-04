import { definition } from "../../schema/builders";

export default definition({
  "label": "def:homology-theory",
  "title": "Homology theories",
  "defines": [
    "homology-theory"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:TopPair.HomologyPretheory",
    "validation": "external"
  }
});
