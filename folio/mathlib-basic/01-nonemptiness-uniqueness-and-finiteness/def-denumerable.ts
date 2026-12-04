import { definition } from "../../schema/builders";

export default definition({
  "label": "def:denumerable",
  "title": "Denumerable types",
  "defines": [
    "denumerable"
  ],
  "uses": [
    "def:countable"
  ],
  "lean": {
    "ref": "mathlib:Denumerable",
    "validation": "external"
  }
});
