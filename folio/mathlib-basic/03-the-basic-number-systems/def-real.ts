import { definition } from "../../schema/builders";

export default definition({
  "label": "def:real",
  "title": "The real numbers",
  "defines": [
    "real"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Real",
    "validation": "external"
  }
});
