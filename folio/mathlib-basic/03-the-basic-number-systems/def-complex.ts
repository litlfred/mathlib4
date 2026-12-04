import { definition } from "../../schema/builders";

export default definition({
  "label": "def:complex",
  "title": "The complex numbers",
  "defines": [
    "complex"
  ],
  "uses": [
    "def:real"
  ],
  "lean": {
    "ref": "mathlib:Complex",
    "validation": "external"
  }
});
