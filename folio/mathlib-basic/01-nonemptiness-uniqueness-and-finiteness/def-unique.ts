import { definition } from "../../schema/builders";

export default definition({
  "label": "def:unique",
  "title": "Types with a unique element",
  "defines": [
    "unique"
  ],
  "uses": [
    "def:subsingleton",
    "def:nonempty"
  ],
  "lean": {
    "ref": "mathlib:Unique",
    "validation": "external"
  }
});
