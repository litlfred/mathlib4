import { definition } from "../../schema/builders";

export default definition({
  "label": "def:multiset",
  "title": "Multisets",
  "defines": [
    "multiset"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Multiset",
    "validation": "external"
  }
});
